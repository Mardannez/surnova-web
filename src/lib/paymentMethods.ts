export const paymentMethods = [
  {
    id: 'transfer',
    label: 'Transferencia bancaria',
    description: 'Transferencia desde tu banco',
    icon: 'BuildingLibraryIcon',
  },
  {
    id: 'deposit',
    label: 'Depósito bancario',
    description: 'Depósito en ventanilla o cajero',
    icon: 'BanknotesIcon',
  },
  {
    id: 'cod',
    label: 'Pago contra entrega',
    description: 'Sujeto a cobertura en tu zona',
    icon: 'TruckIcon',
  },
  {
    id: 'link',
    label: 'Pago mediante enlace',
    description: 'La tienda coordinará el envío del enlace',
    icon: 'LinkIcon',
  },
] as const;

export type PaymentMethod = (typeof paymentMethods)[number]['id'];
