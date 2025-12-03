import { Admin_B4M_ParcelTable } from './Admin_B4M_ParcelTable';

type Admin_B4M_ShippingProps = {
  onViewOrderDetails: (orderId: string) => void;
};

export function Admin_B4M_Shipping({ onViewOrderDetails }: Admin_B4M_ShippingProps) {
  return <Admin_B4M_ParcelTable status="shipping" onViewOrderDetails={onViewOrderDetails} />;
}