import { Router } from 'express';
import { getSupabaseClient } from '../storage/database/supabase-client';

const router = Router();

// 生成随机分享码
function generateShareCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  let code = '';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// 创建分享链接
router.post('/api/share', async (req, res) => {
  try {
    const { note_id, title, content, author_name, tags, is_public } = req.body;

    if (!note_id || !title || !content) {
      return res.status(400).json({ error: '缺少必填字段' });
    }

    const client = getSupabaseClient();
    const share_code = generateShareCode();

    const { data, error } = await client
      .from('shared_notes')
      .insert({
        note_id,
        title,
        content,
        author_name: author_name || '匿名用户',
        tags: tags ? JSON.stringify(tags) : null,
        is_public: is_public || false,
        share_code,
      })
      .select()
      .single();

    if (error) throw new Error(`创建分享失败: ${error.message}`);

    res.json({ success: true, share_code, data });
  } catch (err) {
    console.error('分享失败:', err);
    res.status(500).json({ error: '分享失败，请稍后重试' });
  }
});

// 通过分享码获取笔记
router.get('/api/share/:shareCode', async (req, res) => {
  try {
    const { shareCode } = req.params;

    if (!shareCode) {
      return res.status(400).json({ error: '缺少分享码' });
    }

    const client = getSupabaseClient();

    // 获取笔记
    const { data: note, error } = await client
      .from('shared_notes')
      .select('*')
      .eq('share_code', shareCode)
      .maybeSingle();

    if (error) throw new Error(`获取分享笔记失败: ${error.message}`);
    if (!note) {
      return res.status(404).json({ error: '分享不存在或已失效' });
    }

    // 增加浏览次数
    await client
      .from('shared_notes')
      .update({ view_count: (note.view_count || 0) + 1 })
      .eq('share_code', shareCode);

    // 获取评论数
    const { count: commentCount } = await client
      .from('note_comments')
      .select('*', { count: 'exact', head: true })
      .eq('shared_note_id', note.id);

    res.json({
      success: true,
      data: {
        ...note,
        tags: note.tags ? JSON.parse(note.tags) : [],
        comment_count: commentCount || 0,
      }
    });
  } catch (err) {
    console.error('获取分享笔记失败:', err);
    res.status(500).json({ error: '获取分享笔记失败' });
  }
});

// 获取公开笔记本列表
router.get('/api/share/public/list', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    const client = getSupabaseClient();

    // 获取公开笔记本
    const { data, error, count } = await client
      .from('shared_notes')
      .select('id, share_code, title, author_name, tags, view_count, like_count, created_at', { count: 'exact' })
      .eq('is_public', true)
      .order('created_at', { ascending: false })
      .range(offset, offset + Number(limit) - 1);

    if (error) throw new Error(`获取公开笔记失败: ${error.message}`);

    res.json({
      success: true,
      data: data?.map(n => ({
        ...n,
        tags: n.tags ? JSON.parse(n.tags) : [],
      })) || [],
      total: count || 0,
    });
  } catch (err) {
    console.error('获取公开笔记失败:', err);
    res.status(500).json({ error: '获取公开笔记失败' });
  }
});

// 发布/取消发布到社区
router.put('/api/share/:shareCode/public', async (req, res) => {
  try {
    const { shareCode } = req.params;
    const { is_public } = req.body;

    const client = getSupabaseClient();

    const { data, error } = await client
      .from('shared_notes')
      .update({ is_public, updated_at: new Date().toISOString() })
      .eq('share_code', shareCode)
      .select()
      .single();

    if (error) throw new Error(`更新发布状态失败: ${error.message}`);

    res.json({ success: true, data });
  } catch (err) {
    console.error('更新发布状态失败:', err);
    res.status(500).json({ error: '更新失败' });
  }
});

// 添加评论
router.post('/api/share/:shareCode/comment', async (req, res) => {
  try {
    const { shareCode } = req.params;
    const { author_name, content, parent_id } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: '评论内容不能为空' });
    }

    const client = getSupabaseClient();

    // 先获取笔记ID
    const { data: note, error: noteError } = await client
      .from('shared_notes')
      .select('id')
      .eq('share_code', shareCode)
      .maybeSingle();

    if (noteError) throw new Error(`获取笔记失败: ${noteError.message}`);
    if (!note) {
      return res.status(404).json({ error: '分享不存在' });
    }

    const { data, error } = await client
      .from('note_comments')
      .insert({
        shared_note_id: note.id,
        author_name: author_name || '访客',
        content: content.trim(),
        parent_id: parent_id || null,
      })
      .select()
      .single();

    if (error) throw new Error(`添加评论失败: ${error.message}`);

    res.json({ success: true, data });
  } catch (err) {
    console.error('添加评论失败:', err);
    res.status(500).json({ error: '添加评论失败' });
  }
});

// 获取评论列表
router.get('/api/share/:shareCode/comments', async (req, res) => {
  try {
    const { shareCode } = req.params;

    const client = getSupabaseClient();

    // 获取笔记ID
    const { data: note, error: noteError } = await client
      .from('shared_notes')
      .select('id')
      .eq('share_code', shareCode)
      .maybeSingle();

    if (noteError) throw new Error(`获取笔记失败: ${noteError.message}`);
    if (!note) {
      return res.status(404).json({ error: '分享不存在' });
    }

    // 获取评论
    const { data, error } = await client
      .from('note_comments')
      .select('*')
      .eq('shared_note_id', note.id)
      .order('created_at', { ascending: true });

    if (error) throw new Error(`获取评论失败: ${error.message}`);

    res.json({ success: true, data: data || [] });
  } catch (err) {
    console.error('获取评论失败:', err);
    res.status(500).json({ error: '获取评论失败' });
  }
});

// 点赞
router.post('/api/share/:shareCode/like', async (req, res) => {
  try {
    const { shareCode } = req.params;

    const client = getSupabaseClient();

    const { data: note, error: getError } = await client
      .from('shared_notes')
      .select('id, like_count')
      .eq('share_code', shareCode)
      .maybeSingle();

    if (getError) throw new Error(`获取笔记失败: ${getError.message}`);
    if (!note) {
      return res.status(404).json({ error: '分享不存在' });
    }

    const { data, error } = await client
      .from('shared_notes')
      .update({ like_count: (note.like_count || 0) + 1 })
      .eq('share_code', shareCode)
      .select()
      .single();

    if (error) throw new Error(`点赞失败: ${error.message}`);

    res.json({ success: true, like_count: data.like_count });
  } catch (err) {
    console.error('点赞失败:', err);
    res.status(500).json({ error: '点赞失败' });
  }
});

// 删除分享
router.delete('/api/share/:shareCode', async (req, res) => {
  try {
    const { shareCode } = req.params;

    const client = getSupabaseClient();

    const { error } = await client
      .from('shared_notes')
      .delete()
      .eq('share_code', shareCode);

    if (error) throw new Error(`删除分享失败: ${error.message}`);

    res.json({ success: true });
  } catch (err) {
    console.error('删除分享失败:', err);
    res.status(500).json({ error: '删除分享失败' });
  }
});

export default router;
