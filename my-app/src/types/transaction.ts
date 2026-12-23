export type TransactionView = {
  id: string;
  title: string;
  category: string;
  subcategory?: string;
  type: string;
  amountPaise: number;
  paymentMethod: string;
  date: string;
  classification?: string | null;
  status: string;
  categoryId?: string | null;
  paymentMethodId?: string | null;
};