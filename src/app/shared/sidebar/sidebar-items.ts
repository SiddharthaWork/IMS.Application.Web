export const sidebarItems = [
    { 
      icon: 'dashboard', 
      label: 'Dashboard',
      route: '/dashboard'
    },
    { 
      icon: 'inventory_2', 
      label: 'Inventory', 
      route: '/inventory',
      expanded: false,
      children: [
        { icon: 'category', label: 'Products', route: '/inventory/products' },
        { icon: 'storage', label: 'Stock', route: '/inventory/stock' },
      ]
    },
    { 
      icon: 'shopping_cart', 
      label: 'Purchases', 
      route: '/purchases',
      expanded: false,
      children: [
        { icon: 'local_shipping', label: 'Suppliers', route: '/purchases/suppliers' },
        { icon: 'assignment', label: 'Purchase Order', route: '/purchases/order' },
        { icon: 'inventory', label: 'Purchase Receives', route: '/purchases/receives' }
      ]
    },
    { 
      icon: 'point_of_sale', 
      label: 'Sales', 
      route: '/sales',
      expanded: false,
      children: [
        { icon: 'people', label: 'Customer', route: '/sales/customer' },
        { icon: 'history', label: 'Sales History', route: '/sales/history' },
      ]
    },
    { 
      icon: 'bar_chart', 
      label: 'Reports', 
      expanded: false,
      children: [
        { icon: 'paid', label: 'Profit/Loss Report', route: '/reports/profit' }
      ]
    }
  ];
  