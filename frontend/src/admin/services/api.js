import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder';

const supabase = createClient(supabaseUrl, supabaseKey);

// ── Auth (still hardcoded — Supabase Auth is overkill for 1 admin) ────────────
export const login = async (username, password) => {
  if (username === 'yoni' && password === 'admin') {
    const token = btoa(JSON.stringify({ username, role: 'admin', exp: Date.now() + 7 * 24 * 60 * 60 * 1000 }));
    return { token, admin: { username, role: 'admin' } };
  }
  throw { response: { status: 401 } };
};

// ── Products ──────────────────────────────────────────────────────────────────
export const getProducts = async () => {
  const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
};

export const createProduct = async (p) => {
  const { data, error } = await supabase.from('products').insert([{
    name_en: p.name_en || p.name?.en,
    name_am: p.name_am || p.name?.am,
    price: p.price,
    image: p.image,
    category: p.category,
    stock: p.stock,
    origin: p.origin,
    age: p.age,
    material: p.material,
    condition: p.condition,
    region: p.region,
    story: p.story,
    description_en: p.description_en,
    description_am: p.description_am,
    is_sample: p.is_sample || false,
  }]).select().single();
  if (error) throw error;
  return data;
};

export const updateProduct = async (id, p) => {
  const { data, error } = await supabase.from('products').update({
    name_en: p.name_en || p.name?.en,
    name_am: p.name_am || p.name?.am,
    price: p.price,
    image: p.image,
    category: p.category,
    stock: p.stock,
    origin: p.origin,
    age: p.age,
    material: p.material,
    condition: p.condition,
    region: p.region,
    story: p.story,
    description_en: p.description_en,
    description_am: p.description_am,
    is_sample: p.is_sample,
  }).eq('id', id).select().single();
  if (error) throw error;
  return data;
};

export const deleteProduct = async (id) => {
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) throw error;
};

// ── Orders ────────────────────────────────────────────────────────────────────
export const getOrders = async () => {
  const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
};

export const updateOrderStatus = async (id, status) => {
  const { data, error } = await supabase.from('orders').update({ status }).eq('id', id).select().single();
  if (error) throw error;
  return data;
};

export default supabase;
