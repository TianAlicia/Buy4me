import { Admin_WH_OrderTable } from './Admin_WH_OrderTable';

type Admin_WH_OrderListProps = {
  status: 'pending' | 'received' | 'shipped' | 'cancelled';
  onViewOrderDetails: (orderId: string) => void;
};

export function Admin_WH_OrderList({ status, onViewOrderDetails }: Admin_WH_OrderListProps) {
  return <Admin_WH_OrderTable status={status} onViewOrderDetails={onViewOrderDetails} />;
}