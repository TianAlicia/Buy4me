import { Address } from '../App';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MapPin, Phone, Edit2, Trash2, Star } from 'lucide-react';

type AddressCardProps = {
  address: Address;
  onEdit: () => void;
  onDelete: () => void;
  onSetDefault: () => void;
};

export function AddressCard({ address, onEdit, onDelete, onSetDefault }: AddressCardProps) {
  return (
    <Card className="p-4">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <p className="text-gray-900">{address.name}</p>
            {address.isDefault && (
              <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                Default
              </Badge>
            )}
          </div>
          
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Phone className="size-4 flex-shrink-0" />
              <span className="break-all">{address.phone}</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="size-4 mt-0.5 flex-shrink-0" />
              <span className="break-words">{address.address}</span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-2 justify-end sm:ml-4">
          {!address.isDefault && (
            <Button
              onClick={onSetDefault}
              variant="ghost"
              size="sm"
              title="Set as Default"
            >
              <Star className="size-4" />
            </Button>
          )}
          <Button
            onClick={onEdit}
            variant="ghost"
            size="sm"
            title="Edit"
          >
            <Edit2 className="size-4" />
          </Button>
          <Button
            onClick={onDelete}
            variant="ghost"
            size="sm"
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
            title="Delete"
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}