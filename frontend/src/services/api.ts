import { supabase } from '@/lib/supabase';
import { Product, CartItem } from '@/types';

// ── Products ──────────────────────────────────────────────────────────────────

export const getProducts = async (): Promise<Product[]> => {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) { console.error(error); return []; }

  return (data || []).map(row => ({
    id: row.id,
    name: { en: row.name_en, am: row.name_am || row.name_en },
    price: row.price,
    image: row.image || '',
    category: row.category || 'other',
    stock: row.stock ?? 1,
    origin: row.origin,
    age: row.age,
    material: row.material,
    condition: row.condition,
    region: row.region,
    story: row.story,
    description: { en: row.description_en || '', am: row.description_am || '' },
    isSample: row.is_sample,
  }));
};

export const createProduct = async (product: Omit<Product, 'id'>) => {
  const { data, error } = await supabase.from('products').insert([{
    name_en: product.name.en,
    name_am: product.name.am,
    price: product.price,
    image: product.image,
    category: product.category,
    stock: product.stock,
    origin: product.origin,
    age: product.age,
    material: product.material,
    condition: product.condition,
    region: product.region,
    story: product.story,
    description_en: product.description?.en,
    description_am: product.description?.am,
    is_sample: product.isSample,
  }]).select().single();

  if (error) throw error;
  return data;
};

export const updateProduct = async (id: string, product: Partial<Product>) => {
  const { data, error } = await supabase.from('products').update({
    name_en: product.name?.en,
    name_am: product.name?.am,
    price: product.price,
    image: product.image,
    category: product.category,
    stock: product.stock,
    origin: product.origin,
    age: product.age,
    material: product.material,
    condition: product.condition,
    region: product.region,
    story: product.story,
    description_en: product.description?.en,
    description_am: product.description?.am,
    is_sample: product.isSample,
  }).eq('id', id).select().single();

  if (error) throw error;
  return data;
};

export const deleteProduct = async (id: string) => {
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) throw error;
};

// ── Orders ────────────────────────────────────────────────────────────────────

export const createOrder = async (
  customerInfo: { name: string; email: string; phone: string; address: string },
  items: CartItem[],
  total: number
) => {
  const { data, error } = await supabase.from('orders').insert([{
    customer_name: customerInfo.name,
    customer_email: customerInfo.email,
    customer_phone: customerInfo.phone,
    customer_address: customerInfo.address,
    items: items.map(i => ({
      id: i.product.id,
      name: i.product.name.en,
      price: i.product.price,
      quantity: i.quantity,
    })),
    total,
    status: 'pending',
  }]).select().single();

  if (error) throw error;
  return data;
};

export const getOrders = async () => {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
};

export const updateOrderStatus = async (id: string, status: string) => {
  const { data, error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};
