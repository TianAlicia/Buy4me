import { Admin_CustomerTable } from './Admin_CustomerTable';

type Admin_CustomerListProps = {
  onViewAccount: (customerId: string) => void;
  onViewHistory: (customerId: string) => void;
};

export function Admin_CustomerList({ onViewAccount, onViewHistory }: Admin_CustomerListProps) {
  return <Admin_CustomerTable onViewAccount={onViewAccount} onViewHistory={onViewHistory} />;
}