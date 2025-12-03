import { Admin_B4M_OrderTable } from './Admin_B4M_OrderTable';

type Admin_B4M_OrderListProps = {
  status: 'all' | 'submitted' | 'pending_payment' | 'paid' | 'procured' | 'special';
  onViewOrderDetails: (orderId: string) => void;
};

export function Admin_B4M_OrderList({ status, onViewOrderDetails }: Admin_B4M_OrderListProps) {
  return <Admin_B4M_OrderTable status={status} onViewOrderDetails={onViewOrderDetails} />;
}