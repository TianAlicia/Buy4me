import { Admin_B4M_ParcelTable } from './Admin_B4M_ParcelTable';

type Admin_B4M_DeliveredProps = {
  onViewOrderDetails: (orderId: string) => void;
};

export function Admin_B4M_Delivered({ onViewOrderDetails }: Admin_B4M_DeliveredProps) {
  return <Admin_B4M_ParcelTable status="delivered" onViewOrderDetails={onViewOrderDetails} />;
}