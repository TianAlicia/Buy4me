import { Admin_B4M_ParcelTable } from './Admin_B4M_ParcelTable';

type Admin_B4M_ArrivedProps = {
  onViewOrderDetails: (orderId: string) => void;
};

export function Admin_B4M_Arrived({ onViewOrderDetails }: Admin_B4M_ArrivedProps) {
  return <Admin_B4M_ParcelTable status="arrived" onViewOrderDetails={onViewOrderDetails} />;
}