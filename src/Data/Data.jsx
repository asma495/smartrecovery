export const userReport = [
  {
    userid: "7892",
    username: "Ali Akber",
    cnic: "041-62471-27191",
    Address: "Demo12345,Street 2",
    mobile: "+92 000 000 000",
   package: "4",
    registrationdata: "23-04-2025",
  },
  {
    userid: "7892",
    username: "Ali Akber",
    cnic: "041-62471-27191",
    Address: "Demo12345,Street 2",
    mobile: "+92 000 000 000",
   package: "4",
    registrationdata: "23-04-2025",
  },
   {
    userid: "7892",
    username: "Ali Akber",
    cnic: "041-62471-27191",
    Address: "Demo12345,Street 2",
    mobile: "+92 000 000 000",
   package: "4",
    registrationdata: "23-04-2025",
  },
  {
    userid: "7892",
    username: "Ali Akber",
    cnic: "041-62471-27191",
    Address: "Demo12345,Street 2",
    mobile: "+92 000 000 000",
   package: "4",
    registrationdata: "23-04-2025",
  },
  {
    userid: "7892",
    username: "Ali Akber",
    cnic: "041-62471-27191",
    Address: "Demo12345,Street 2",
    mobile: "+92 000 000 000",
   package: "4",
    registrationdata: "23-04-2025",
  },
  {
    userid: "7892",
    username: "Ali Akber",
    cnic: "041-62471-27191",
    Address: "Demo12345,Street 2",
    mobile: "+92 000 000 000",
   package: "4",
    registrationdata: "23-04-2025",
  },
  {
    userid: "7892",
    username: "Ali Akber",
    cnic: "041-62471-27191",
    Address: "Demo12345,Street 2",
    mobile: "+92 000 000 000",
   package: "4",
    registrationdata: "23-04-2025",
  },

];
export const accountEntryFields = {
  formTitle: 'Accounts Entry',
  formFields: {
    entryDate: { label: 'Entry Date', type: 'date', required: true },
    accountType: { 
      label: 'Account Type', 
      type: 'select', 
      required: true,
      options: [
        { value: '', label: 'Account Type (Income/Expense)' },
        { value: 'income', label: 'Income' },
        { value: 'expense', label: 'Expense' }
      ]
    },
    category: { 
      label: 'Category', 
      type: 'select', 
      required: true,
      options: [
        { value: '', label: 'Billing' },
        { value: 'internet', label: 'Internet' },
        { value: 'utility', label: 'Utility' },
        { value: 'salary', label: 'Salary' },
        { value: 'maintenance', label: 'Maintenance' }
      ]
    },
    description: { label: 'Description', type: 'text', required: true },
    amount: { label: 'Amount ', type: 'number', required: true },
    paymentMethod: { 
      label: 'Payment Method', 
      type: 'select', 
      required: true,
      options: [
        { value: '', label: 'Payment Method' },
        { value: 'cash', label: 'Cash' },
        { value: 'bank', label: 'Bank Transfer' },
        { value: 'card', label: 'Card' }
      ]
    },
    transactionId: { label: 'Transaction ID (if online)', type: 'text', required: false },
    receivedPaidBy: { label: 'Received/Paid By', type: 'text', required: true },
    totalUsersInArea: { label: 'Total Users in Area', type: 'text', required: false, className: 'sub-input' },
    approvedBy: { label: 'Approved By', type: 'text', required: true },
    balanceAfterEntry: { label: 'Balance After Entry ', type: 'text', required: true, className: 'sub-input' },
    remarksNotes: { label: 'Remarks/Notes', type: 'textarea', required: true, rows: 4 }
  },
  formSections: [
    {
      // title: 'Entry Date*',
      layout: 'package-fields',
      fields: ['entryDate', 'accountType']
    },
    {
      // title: 'Category* & Description*',
      layout: 'form-row',
      fields: ['category', 'description']
    },
    {
      // title: 'Amount (PKR)*',
      layout: 'form-row',
      fields: ['amount', 'paymentMethod']
    },
    {
      // title: 'Transaction ID (if online)*',
      layout: 'complex',
      fields: [
        { type: 'form-row', fields: ['transactionId', 'receivedPaidBy'] },
        { type: 'sub-fields', fields: ['totalUsersInArea'] }
      ]
    },
    {
      // title: 'Approved By*',
      layout: 'package-fields',
      fields: ['approvedBy', 'balanceAfterEntry']
    },
    {
      // title: 'Remarks/Notes*',
      layout: 'full',
      fields: ['remarksNotes']
    }
  ]
};
export const dealerRecordFields = {
  formTitle: 'Dealer Records',
  formFields: {
    dealerId: { label: 'Dealer ID', type: 'text', required: true },
    orderName: { label: 'Dealer Name', type: 'text', required: false, className: 'sub-input' },
    franchiseName: { label: 'Franchise Name', type: 'text', required: true },
    mobileNumber: { label: 'Cnic Number', type: 'tel', required: false, className: 'sub-input' },
    mobileNumber2: { label: 'Mobile Number', type: 'tel', required: true },
    email: { label: 'Email', type: 'email', required: false, className: 'sub-input' },
    areaTown: { label: 'Area/Town', type: 'text', required: true },
    city: { label: 'City', type: 'text', required: false, className: 'sub-input' },
    address: { label: 'Address*', type: 'text', required: true },
    commissionRate: { label: 'Commission Rate', type: 'text', required: true },
    totalUsersAssigned: { label: 'Total Users Assigned', type: 'text', required: true, className: 'sub-input' },
    openingBalance: { label: 'Opening Balance', type: 'text', required: false, className: 'sub-input' },
    remarksNotes: { label: 'Remarks/Notes', type: 'textarea', required: true, rows: 4 }
  },
  formSections: [
    {
      // title: 'Dealer ID*',
      layout: 'package-fields',
      fields: ['dealerId', 'orderName']
    },
    {
      // title: 'Franchise Name*',
      layout: 'package-fields',
      fields: ['franchiseName', 'mobileNumber']
    },
    {
      // title: 'Mobile Number*',
      layout: 'package-fields',
      fields: ['mobileNumber2', 'email']
    },
    {
      // title: 'Area/Town*',
      layout: 'package-fields',
      fields: ['areaTown', 'city']
    },
    {
      // title: 'Address*',
      layout: 'full',
      fields: ['address']
    },
    {
      // title: 'Commission Rate*',
      layout: 'complex',
      fields: [
        { type: 'package-fields', fields: ['commissionRate', 'totalUsersAssigned'] },
        { type: 'sub-fields', fields: ['openingBalance'] }
      ]
    },
    {
      // title: 'Remarks/Notes*',
      layout: 'full',
      fields: ['remarksNotes']
    }
  ]
};
export const dealerPaymentCollectionFields = {
  formTitle: 'Dealer Payment Collection',
  formFields: {
    collectionDate: { label: 'Search Dealer', type: 'search', required: true, style: { color: 'gray' } },
    dealerId: { label: 'Dealer ID', type: 'text', required: true, disabled: true },
    dealerName: { label: 'Dealer Name', type: 'text', required: true, disabled: true },
    areaZone: { label: 'Area / Zone*', type: 'text', required: true, disabled: true, className: 'sub-input' },
    address: { label: 'Address', type: 'text', required: true, disabled: true },
    city: { label: 'City', type: 'text', required: false, disabled: true, className: 'sub-input' },
    commissionRate: { label: 'Commission Rate', type: 'text', required: false, disabled: true },
    openingBalance: { label: 'Opening Balance', type: 'text', required: false, disabled: true, className: 'sub-input' },
    amountReceived: { label: 'Last Amount Received', type: 'number', required: true, disabled: true },
    longPaymentDate: { label: 'Last Payment Date', type: 'date', required: false, disabled: true, className: 'sub-input' },
    currentBalance: { label: 'Current Balance', type: 'text', required: false, disabled: true, className: 'sub-input' },
    amountReceived2: { label: 'Amount Received', type: 'number', required: true },
    paymentMethod: { 
      label: 'Payment Method', 
      type: 'select', 
      required: true,
      options: [
        { value: '', label: 'Payment Method' },
        { value: 'cash', label: 'Cash' },
        { value: 'bank', label: 'Bank Transfer' },
        { value: 'card', label: 'Card' }
      ],
      style: { color: 'gray' }
    },
    transactionId: { label: 'Transaction ID (if online)', type: 'text', required: false, disabled: true },
    remarksNotes: { label: 'Remarks/Notes', type: 'textarea', required: true, rows: 4 }
  },
  formSections: [
    {
      // title: 'Search Dealer',
      layout: 'package-fields',
      fields: ['collectionDate', 'dealerId']
    },
    {
      // title: 'Dealer Name*',
      layout: 'package-fields',
      fields: ['dealerName', 'areaZone']
    },
    {
      // title: 'Address*',
      layout: 'package-fields',
      fields: ['address', 'city']
    },
    {
      // title: 'Commission Rate (%)',
      layout: 'package-fields',
      fields: ['commissionRate', 'openingBalance']
    },
    {
      // title: 'Last Amount Received',
      layout: 'package-fields',
      fields: ['amountReceived', 'longPaymentDate']
    },
    {
      // title: 'Current Balance*',
      layout: 'package-fields',
      fields: ['currentBalance']
    },
    {
      // title: 'payment-fields-row',
      layout: 'complex',
      fields: [
        { 
          type: 'custom', 
          layout: 'inline',
          fields: [
            { field: 'amountReceived2', containerClass: 'form-section' },
            { field: 'paymentMethod', containerClass: 'form-section' }
          ]
        }
      ]
    },
    {
      // title: 'Transaction ID (if online)*',
      layout: 'full',
      fields: ['transactionId']
    },
    {
      // title: 'Remarks/Notes*',
      layout: 'full',
      fields: ['remarksNotes']
    }
  ]
};
// User Record
export const userRecordFields = {
  formTitle: 'User Record Form',
  formFields: {
    userId: { label: 'User ID', type: 'text', required: true, placeholder: 'User ID' },
    fullName: { label: 'Full Name', type: 'text', required: true, placeholder: 'Full Name' },
    cnicNumber: { label: 'CNIC Number', type: 'text', required: true, placeholder: 'NIC' },
    mobile: { label: 'Mobile', type: 'tel', required: false, placeholder: 'Mobile' },
    areaTown: { label: 'Area/Town', type: 'text', required: true, placeholder: 'Area' },
    address: { label: 'Address', type: 'text', required: true, placeholder: 'Address' },
    connectionType: { 
      label: 'Connection Type', 
      type: 'select', 
      required: true,
      options: [
        { value: '', label: 'Select Type', style: { color: 'gray' } },
        { value: 'filter', label: 'Filter' }
      ],
      style: { color: 'gray' }
    },
    packageName: { label: 'Package Name', type: 'text', required: true, placeholder: 'Package Name*', className: 'sub-input' },
    productName: { label: 'Product Name', type: 'text', required: false, placeholder: 'Product Name', className: 'sub-input' },
    internetSpeed: { label: 'Internet Speed ', type: 'text', required: true, placeholder: 'Internet Speed (Mbps)*', className: 'sub-input' },
    output: { label: 'Output', type: 'text', required: false, placeholder: 'Output', className: 'sub-input' },
    monthlyCharges: { label: 'Monthly Charges*', type: 'number', required: true, placeholder: 'Monthly Charges' },
    installationCharges: { label: 'Installation Charges', type: 'number', required: true, placeholder: 'Installation Charges', className: 'sub-input' },
    installationDate: { label: 'Installation Date', type: 'date', required: true, style: { color: 'gray' }, className: 'sub-input' },
    activationDate: { label: 'Activation Date', type: 'date', required: true, style: { color: 'gray' } },
    onuRouterModel: { label: 'ONU/Router Model', type: 'text', required: true, placeholder: 'ONU/Router Model*', style: { color: 'gray' }, className: 'sub-input' },
    billingDate: { label: 'Billing Date', type: 'date', required: true, style: { color: 'gray' }, className: 'sub-input' },
    dueDate: { label: 'Due Date', type: 'date', required: true, style: { color: 'gray' } },
    paymentMethod: { 
      label: 'Payment Method', 
      type: 'select', 
      required: true,
      options: [
        { value: '', label: 'Select Method', style: { color: 'gray' } },
        { value: 'cash', label: 'Cash' },
        { value: 'bank', label: 'Bank Transfer' },
        { value: 'card', label: 'Card' },
        { value: 'digital', label: 'Digital Wallet' }
      ],
      style: { color: 'gray' }
    },
    operatorLineman: { label: 'Operator/Lineman', type: 'text', required: true, placeholder: 'Operator/Lineman*', className: 'sub-input' },
    remarksNotes: { label: 'Remarks/Notes', type: 'textarea', required: true, rows: 4 }
  },
  formSections: [
    {
      // title: 'USER-FIELDS-ROW',
      layout: 'package-fields',
      fields: ['userId', 'fullName']
    },
    {
      // title: 'CNIC-MOBILE-ROW',
      layout: 'form-row',
      fields: ['cnicNumber', 'mobile']
    },
    {
      // title: 'AREA-ADDRESS-ROW',
      layout: 'package-fields',
      fields: ['areaTown', 'address']
    },
{
  // title: 'CONNECTION TYPE*',
  layout: 'complex',
  fields: [
    {
      type: 'package-fields',
      fields: ['connectionType', 'packageName', 'productName']
    },
    {
      type: 'package-fields',
      fields: ['internetSpeed', 'output']
    }
  ]
},
    {
      // title: 'Charges*',
      layout: 'complex',
      fields: [
        {
          type: 'package-fields',
          fields: ['monthlyCharges', 'installationCharges', 'installationDate']
        }
      ]
    },
    {
      // title: 'Activation Date*',
      layout: 'complex',
      fields: [
        {
          type: 'package-fields',
          fields: ['activationDate', 'onuRouterModel', 'billingDate']
        }
      ]
    },
    {
      // title: 'Due Date*',
      layout: 'complex',
      fields: [
        {
          type: 'package-fields',
          fields: ['dueDate', 'paymentMethod', 'operatorLineman']
        }
      ]
    },
    {
      // title: 'Remarks/Notes*',
      layout: 'full',
      fields: ['remarksNotes']
    }
  ]
};
export const userPaymentCollectionFields = {
  formTitle: 'User Payment Collection Form',
  formFields: {
    collectionDate: { label: 'Search User', type: 'search', required: true, style: { color: 'gray' } },
    userIdAccountNo: { label: 'User ID / Account No.', type: 'text', required: true, disabled: true, placeholder: 'User ID / Account No.*' },
    userName: { label: 'User Name', type: 'text', required: true, disabled: true, placeholder: 'User Name' },
    mobile: { label: 'Mobile', type: 'tel', required: true, disabled: true, placeholder: 'Mobile' },
    address: { label: 'Address', type: 'text', required: true, disabled: true, placeholder: 'Address' },
    areaTown: { label: 'Area/Town', type: 'text', required: true, disabled: true, placeholder: 'Area/Town' },
    city: { label: 'City', type: 'text', required: true, disabled: true, placeholder: 'City' },
    monthlyPackage: { label: 'Monthly Package', type: 'text', required: true, placeholder: 'Monthly Package' },
    monthlyCharges: { label: 'Monthly Charges', type: 'text', required: true, disabled: true, placeholder: 'Monthly Charges', className: 'sub-input' },
    previousBalance: { label: 'Previous Balance', type: 'text', required: false, disabled: true, placeholder: 'Previous Balance', className: 'sub-input' },
    amountReceived: { label: 'Amount Received', type: 'number', required: true, disabled: true, placeholder: 'Amount Received' },
    paymentMethod: { 
      label: 'Payment Method', 
      type: 'select', 
      required: true,
      options: [
        { value: '', label: 'Select Method', style: { color: 'gray' } },
        { value: 'cash', label: 'Cash' },
        { value: 'bank', label: 'Bank Transfer' },
        { value: 'card', label: 'Card' },
        { value: 'digital', label: 'Digital Wallet' }
      ],
      style: { color: 'gray' }
    },
    // transactionId: { label: 'Transaction ID (if online)*', type: 'text', required: false, placeholder: 'Transaction ID' },
    receivedBy: { label: 'Received By ', type: 'text', required: true, disabled: true, placeholder: 'Received By' },
    currentBalance: { label: 'Current Balance', type: 'number', required: true, disabled: true, placeholder: 'Current Balance' },
    remarksNotes: { label: 'Remarks/Notes', type: 'textarea', required: true, rows: 4, placeholder: 'Remarks/Notes' }
  },
  formSections: [
    {
      // title: 'Search User',
      layout: 'complex',
      fields: [
        {
          type: 'package-fields',
          fields: ['collectionDate', 'userIdAccountNo']
        }
      ]
    },
    {
      // title: 'User Name*',
      layout: 'form-row',
      fields: ['userName', 'mobile']
    },
    {
      // title: 'Address*',
      layout: 'full',
      fields: ['address']
    },
    {
      // title: 'Area/Town*',
      layout: 'form-row',
      fields: ['areaTown', 'city']
    },
    {
      // title: 'Monthly Package*',
      layout: 'complex',
      fields: [
        {
          type: 'package-fields',
          fields: ['monthlyPackage', 'monthlyCharges', 'previousBalance']
        }
      ]
    },
    {
      // title: 'Amount Received*',
      layout: 'form-row',
      fields: ['amountReceived', 'paymentMethod']
    },
    {
      // title: 'Received By (Desire/Operator)*',
      layout: 'complex',
      fields: [
        {
          type: 'form-row',
          fields: ['receivedBy', 'currentBalance']
        }
      ]
    },
    {
      // title: 'Remarks/Notes*',
      layout: 'full',
      fields: ['remarksNotes']
    }
  ]
};

 export const userManagementFields = {
    formTitle: 'User Management Form',
    formFields: {
      search: { label: 'User Search', type: 'search', required: true, style: { color: 'gray' }, placeholder: 'User Id' },
      userName: { label: 'User Name', type: 'text', required: true, disabled: true, placeholder: 'User Name' },
      mobile: { label: 'Mobile', type: 'tel', required: true, disabled: true, placeholder: 'Mobile' },
      address: { label: 'Address', type: 'text', required: true, disabled: true, placeholder: 'Address' },
      areaTown: { label: 'Area/Town', type: 'text', required: true, disabled: true, placeholder: 'Area/Town' },
      city: { label: 'City', type: 'text', required: true, disabled: true, placeholder: 'City' },
      monthlyPackage: { label: 'Monthly Package', type: 'text', required: true, placeholder: 'Monthly Package' },
      monthlyCharger: { label: 'Monthly Charges', type: 'text', required: false, placeholder: 'Monthly Charges', className: 'sub-input' },
      previousBalance: { label: 'Previous Balance', type: 'text', required: false, disabled: true, placeholder: 'Previous Balance', className: 'sub-input' },
      amountReceived: { label: 'Amount Received', type: 'number', required: true, disabled: true, placeholder: 'Amount Received' },
      paymentMethod: { 
        label: 'Payment Method', 
        type: 'select', 
        required: true,
        options: [
          { value: '', label: 'Select Method' },
          { value: 'cash', label: 'Cash' },
          { value: 'bank', label: 'Bank Transfer' },
          { value: 'card', label: 'Card' },
          { value: 'digital', label: 'Digital Wallet' }
        ]
      },
      remarksNotes: { label: 'Remarks/Notes', type: 'textarea', required: true, rows: 4, placeholder: 'Remarks/Notes' }
    },
    formSections: [
      {
        // title: 'User Search',
        layout: 'full',
        fields: ['search']
      },
      {
        // title: 'User Name*',
        layout: 'form-row',
        fields: ['userName', 'mobile']
      },
      {
        // title: 'Address*',
        layout: 'full',
        fields: ['address']
      },
      {
        // title: 'Area/Town*',
        layout: 'form-row',
        fields: ['areaTown', 'city']
      },
      {
        // title: 'Monthly Package*',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['monthlyPackage', 'monthlyCharger', 'previousBalance']
          }
        ]
      },
      {
        // title: 'Amount Received*',
        layout: 'form-row',
        fields: ['amountReceived', 'paymentMethod']
      },
      {
        // title: 'Other Details',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['targeted', 'transactionId', 'receivedBy', 'currentBalance']
          }
        ]
      },
      {
        // title: 'Remarks/Notes*',
        layout: 'full',
        fields: ['remarksNotes']
      }
    ]
  };
    // Define the form configuration inside the component
  export const dealerCollectionFields = {
    formTitle: 'Dealer Edit Form',
    formFields: {
      dealerId: { label: 'Search Dealer', type: 'text', required: true, placeholder: 'Dealer ID' },
      dealerName: { label: 'Dealer Name', type: 'text', required: true, disabled: true, placeholder: 'Dealer Name', className: 'sub-input' },
      franchiseName: { label: 'Franchise Name', type: 'text', required: true, disabled: true, placeholder: 'Franchise Name' },
      cnicNumber: { label: 'CNIC Number', type: 'tel', required: false, disabled: true, placeholder: 'CNIC Number', className: 'sub-input' },
      mobileNumber: { label: 'Mobile Number', type: 'tel', required: true, placeholder: 'Mobile number' },
      email: { label: 'Email', type: 'email', required: false, disabled: true, placeholder: 'Email', className: 'sub-input' },
      areaTown: { label: 'Area/Town', type: 'text', required: true, placeholder: 'Area/Town' },
      city: { label: 'City', type: 'text', required: false, disabled: true, placeholder: 'City', className: 'sub-input' },
      address: { label: 'Address', type: 'text', required: true, placeholder: 'Address' },
      commissionRate: { label: 'Commission Rate', type: 'text', required: true, disabled: true, placeholder: 'Commission Rate' },
      openingBalance: { label: 'Opening Balance', type: 'text', required: false, disabled: true, placeholder: 'Opening Balance', className: 'sub-input' },
      remarksNotes: { label: 'Remarks/Notes', type: 'textarea', required: true, rows: 4, placeholder: 'Remarks/Notes' }
    },
    formSections: [
      {
        // title: 'Search Dealer',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['dealerId', 'dealerName']
          }
        ]
      },
      {
        // title: 'Franchise Name*',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['franchiseName', 'cnicNumber']
          }
        ]
      },
      {
        // title: 'Mobile Number*',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['mobileNumber', 'email']
          }
        ]
      },
      {
        // title: 'Area/Town*',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['areaTown', 'city']
          }
        ]
      },
      {
        // title: 'Address*',
        layout: 'full',
        fields: ['address']
      },
      {
        // title: 'Commission Rate*',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['commissionRate', 'openingBalance']
          }
        ]
      },
    
      {
        // title: 'Remarks/Notes*',
        layout: 'full',
        fields: ['remarksNotes']
      }
    ]
  };
  // Define the form configuration inside the component
  export const recoveryOfficeFields = {
    formTitle: 'Recovery Officers Form',
    formFields: {
      officerId: { label: 'Officer ID', type: 'text', required: true, placeholder: 'Officer ID' },
      officerName: { label: 'Officer Name', type: 'text', required: true, placeholder: 'Officer Name', className: 'sub-input' },
      cnicNumber: { label: 'CNIC Number', type: 'text', required: true, placeholder: 'CNIC' },
      email: { label: 'Email', type: 'email', required: true, placeholder: 'Email*', className: 'sub-input' },
      mobileNumber: { label: 'Mobile Number', type: 'tel', required: true, placeholder: 'Mobile Number*', className: 'sub-input' },
      alternateNumber: { label: 'Alternate Number', type: 'text', required: false, placeholder: 'Alternate Number', className: 'sub-input' },
      area: { label: 'Area', type: 'text', required: false, placeholder: 'Area' },
      assignedAreas: { label: 'Assigned Areas / Zones', type: 'text', required: true, placeholder: 'Assigned Areas' },
      totalUsersInArea: { label: 'Total Users in Area', type: 'text', required: true, placeholder: 'Total Users in Area', className: 'sub-input' },
      salary: { label: 'Salary', type: 'text', required: true, placeholder: 'Salary' },
      address: { label: 'Address', type: 'text', required: true, placeholder: 'Address' },
      joiningDate: { label: 'Joining Date', type: 'date', required: true, placeholder: 'Joining Date' },
      remarksNotes: { label: 'Remarks/Notes', type: 'textarea', required: true, rows: 4, placeholder: 'Remarks/Notes' }
    },
    formSections: [
      {
        // title: 'Officer ID*',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['officerId', 'officerName']
          }
        ]
      },
      {
        // title: 'CNIC Number*',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['cnicNumber', 'email']
          },
          {
            type: 'package-fields',
            fields: ['mobileNumber', 'alternateNumber']
          }
        ]
      },
      {
        // title: 'Assigned Areas / Zones*',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['assignedAreas', 'totalUsersInArea']
          }
        ]
      },
    {
        // title: salary
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['salary', 'joiningDate']
          }
        ]
      },
      {
        // title: 'Address*',
        layout: 'full',
        fields: ['address']
      },
     
      {
        // title: 'Remarks/Notes*',
        layout: 'full',
        fields: ['remarksNotes']
      }
    ]
  };
  // Define the form configuration inside the component
   export const recoveryEditFields = {
      formTitle: 'Recovery Edit Form',
      formFields: {
        officerId: { label: 'Search Officer ID', type: 'text', required: true, placeholder: 'Officer ID' },
        officerName: { label: 'Officer Name', type: 'text', required: true, disabled: true, placeholder: 'Officer Name', className: 'sub-input' },
        cnicNumber: { label: 'CNIC Number ', type: 'text', required: true, disabled: true, placeholder: 'CNIC' },
        email: { label: 'Email', type: 'email', required: true, disabled: true, placeholder: 'Email*', className: 'sub-input' },
        mobileNumber: { label: 'Mobile Number', type: 'tel', required: true, placeholder: 'Mobile Number*', className: 'sub-input' },
        alternateNumber: { label: 'Alternate Number', type: 'text', required: false, placeholder: 'Alternate Number', className: 'sub-input' },
        area: { label: 'Area', type: 'text', required: false, placeholder: 'Area', disabled: true },
        assignedAreas: { label: 'Assigned Areas / Zones', type: 'text', required: true, disabled: true, placeholder: 'Assigned Areas' },
        totalUsersInArea: { label: 'Total Users in Area', type: 'text', required: true, disabled: true, placeholder: 'Total Users in Area*' },
        salary: { label: 'Salary', type: 'text', required: true, placeholder: 'Salary' },
        address: { label: 'Address', type: 'text', required: true, placeholder: 'Address' },
        joiningDate: { label: 'Joining Date', type: 'date', required: false, disabled: true, placeholder: 'Joining Date' },
        remarksNotes: { label: 'Remarks/Notes', type: 'textarea', required: true, rows: 4, placeholder: 'Remarks/Notes' }
      },
  formSections: [
        {
          // title: 'Officer ID*',
          layout: 'complex',
          fields: [
            {
              type: 'package-fields',
              fields: ['officerId', 'officerName']
            }
          ]
        },
        {
          // title: 'CNIC Number*',
          layout: 'complex',
          fields: [
            {
              type: 'package-fields',
              fields: ['cnicNumber', 'email']
            },
            {
              type: 'package-fields',
              fields: ['mobileNumber', 'alternateNumber']
            }
          ]
        },
        {
          // title: 'Assigned Areas / Zones*',
          layout: 'complex',
          fields: [
            {
              type: 'package-fields',
              fields: ['assignedAreas', 'totalUsersInArea']
            }
          ]
        },
      {
          // title: salary
          layout: 'complex',
          fields: [
            {
              type: 'package-fields',
              fields: ['salary', 'joiningDate']
            }
          ]
        },
        {
          // title: 'Address*',
          layout: 'full',
          fields: ['address']
        },
       
        {
          // title: 'Remarks/Notes*',
          layout: 'full',
          fields: ['remarksNotes']
        }
      ]
    };
   
    // Define the form configuration inside the component
  export const assetsFields = {
      formTitle: 'Assets Records Form',
      formFields: {
        AssetId: { label: 'Asset Id', type: 'text', required: true, placeholder: 'Asset Id' },
        AssetsType: { 
          label: 'Assets Type', 
          type: 'select', 
          required: true,
          options: [
            { value: '', label: 'Select Assets Type' },
            { value: 'ONT', label: 'ONT' },
            { value: 'Router', label: 'Router' },
            { value: 'Switch', label: 'Switch' },
            { value: 'Media Converter', label: 'Media Converter' },
            { value: 'Tools', label: 'Tools' },
            { value: 'UPS', label: 'UPS' },
            { value: 'Solar', label: 'Solar' },
            { value: 'Other', label: 'Other' }
          ]
        },
        Cable: { 
          label: 'Cable', 
          type: 'select', 
          required: true,
          options: [
            { value: '', label: 'Select Cable Type', style: { color: 'gray' } },
            { value: 'OFC', label: 'OFC' },
            { value: '2F', label: '2F' },
            { value: '4F', label: '4F' },
            { value: '6F', label: '6F' },
            { value: '8F', label: '8F' },
            { value: '12F', label: '12F' },
            { value: '24F', label: '24F' },
            { value: '48F', label: '48F' }
          ],
          style: { color: 'gray' }
        },
        Brand: { label: 'Brand', type: 'text', required: false, placeholder: 'Brand', className: 'sub-input' },
        Model: { label: 'Model', type: 'text', required: true, placeholder: 'Model' },
        SerialNumber: { label: 'Serial Number', type: 'text', required: false, placeholder: 'Serial Number', className: 'sub-input' },
        MacAddress: { label: 'Mac Address', type: 'text', required: true, placeholder: 'Mac Address' },
        Quantity: { label: 'Quantity', type: 'text', required: false, placeholder: 'Quantity', className: 'sub-input' },
        Price: { label: 'Price', type: 'text', required: true, placeholder: 'Price' },
        Cellno: { label: 'Cell no', type: 'text', required: true, placeholder: 'Cell no*', className: 'sub-input' },
        PurchaseDate: { label: 'Purchase Date', type: 'date', required: true, placeholder: 'Purchase Date', className: 'sub-input' },
        VendorSupplier: { label: 'Vendor/Supplier', type: 'text', required: false, placeholder: 'Vendor/Supplier', className: 'sub-input' },
        InvoiceNumber: { label: 'Invoice Number*', type: 'text', required: true, placeholder: 'Invoice Number' },
        Warranty: { label: 'Warranty/Expiry', type: 'text', required: false, placeholder: 'Warranty/Expiry', className: 'sub-input' },
        LocationType: { 
          label: 'Location Type', 
          type: 'select', 
          required: true,
          options: [
            { value: '', label: 'Select Location Type' },
            { value: 'Customer premises', label: 'Customer premises' },
            { value: 'Office', label: 'Office' },
            { value: 'WareHouse', label: 'WareHouse' },
            { value: 'Data center', label: 'Data center' },
            { value: 'Pop/Site', label: 'Pop/Site' },
            { value: 'Address', label: 'Address' },
            { value: 'Contact Person', label: 'Contact Person' },
            { value: 'Cell #', label: 'Cell #' }
          ]
        },
        AssetsStatus: { 
          label: 'Assets Status', 
          type: 'select', 
          required: true,
          options: [
            { value: '', label: 'Select Assets Status' },
            { value: 'Active', label: 'Active' },
            { value: 'Spare/idle', label: 'Spare/idle' },
            { value: 'Faulty / Repair', label: 'Faulty / Repair' },
            { value: 'Replaced', label: 'Replaced' },
            { value: 'Returned', label: 'Returned' },
            { value: 'Lost', label: 'Lost' },
            { value: 'Sale', label: 'Sale' }
          ]
        },
        remarksNotes: { label: 'Remarks/Notes', type: 'textarea', required: true, rows: 4, placeholder: 'Remarks/Notes' }
      },
      formSections: [
        {
          // title: 'Asset Id*',
          layout: 'complex',
          fields: [
            {
              type: 'package-fields',
              fields: ['AssetId', 'AssetsType']
            }
          ]
        },
        {
          // title: 'Cable*',
          layout: 'complex',
          fields: [
            {
              type: 'package-fields',
              fields: ['Cable', 'Brand', 'Model', 'SerialNumber', 'MacAddress', 'Quantity']
            }
          ]
        },
        {
          // title: 'Price & Contact',
          layout: 'complex',
          fields: [
            {
              type: 'package-fields',
              fields: ['Price', 'Cellno']
            }
          ]
        },
        {
          // title: 'Location & Status',
          layout: 'complex',
          fields: [
            {
              type: 'form-row',
              fields: ['LocationType', 'AssetsStatus']
            }
          ]
        },
            {
              type: 'full',
              fields: ['PurchaseDate']
            },
        {
          // title: 'Purchase / Warranty Details*',
          
          layout: 'complex',
          fields: [
        
            {
              type: 'package-fields',
              fields: ['VendorSupplier', 'InvoiceNumber']
            },

          ]
        },
                    {
              type: 'full',
              fields: ['Warranty']
            },
        {
          // title: 'Remarks/Notes*',
          layout: 'full',
          fields: ['remarksNotes']
        }
      ]
    };
   
    // Define the form configuration inside the component
    export const assetOutFields = {
      formTitle: 'Assets Out / Disposal / Sale Form',
      formFields: {
        AssetId: { label: 'Asset Id', type: 'text', required: true, placeholder: 'Asset Id' },
        AssetsType: { 
          label: 'Assets Type', 
          type: 'select', 
          required: true,
          options: [
            { value: '', label: 'Select Assets Type' },
            { value: 'ONT', label: 'ONT' },
            { value: 'Router', label: 'Router' },
            { value: 'Switch', label: 'Switch' },
            { value: 'Media Converter', label: 'Media Converter' },
            { value: 'Tools', label: 'Tools' },
            { value: 'UPS', label: 'UPS' },
            { value: 'Solar', label: 'Solar' },
            { value: 'Other', label: 'Other' }
          ]
        },
        Brand: { type: 'text', required: true, placeholder: 'Brand' },
        Model: {type: 'text', required: true, placeholder: 'Model' },
        SerialNumber: { label: 'Serial Number', type: 'text', required: false, placeholder: 'Serial Number' },
        MacAddress: { label: 'Mac Address', type: 'text', required: false, placeholder: 'Mac Address' },
        Quantity: { label: 'Quantity', type: 'text', required: false, placeholder: 'Quantity' },
        Price: { type: 'text', required: true, placeholder: 'Price' },
        Cellno: { type: 'text', required: true, placeholder: 'Cell no*' },
        PurchaseDate: { label: 'Purchase Date', type: 'date', required: true },
        VendorSupplier: { label: 'Vendor/Supplier', type: 'text', required: false, placeholder: 'Vendor/Supplier' },
        InvoiceNumber: { label: 'Invoice Number', type: 'text', required: false, placeholder: 'Invoice Number' },
        Warranty: { label: 'Warranty/Expiry', type: 'text', required: false, placeholder: 'Warranty/Expiry' },
        LocationType: { 
          label: 'Location Type', 
          type: 'select', 
          required: true,
          options: [
            { value: '', label: 'Select Location Type' },
            { value: 'Customer premises', label: 'Customer premises' },
            { value: 'Office', label: 'Office' },
            { value: 'WareHouse', label: 'WareHouse' },
            { value: 'Data center', label: 'Data center' },
            { value: 'Pop/Site', label: 'Pop/Site' },
            { value: 'Address', label: 'Address' },
            { value: 'Contact Person', label: 'Contact Person' },
            { value: 'Cell #', label: 'Cell #' }
          ]
        },
        AssetsStatus: { 
          label: 'Assets Status', 
          type: 'select', 
          required: true,
          options: [
            { value: '', label: 'Select Assets Status' },
            { value: 'Active', label: 'Active' },
            { value: 'Spare/idle', label: 'Spare/idle' },
            { value: 'Faulty / Repair', label: 'Faulty / Repair' },
            { value: 'Replaced', label: 'Replaced' },
            { value: 'Returned', label: 'Returned' },
            { value: 'Lost', label: 'Lost' },
            { value: 'Sale', label: 'Sale' }
          ]
        },
        remarksNotes: { label: 'Remarks / Notes', type: 'textarea', required: true, rows: 4, placeholder: 'Remarks / Notes' }
      },
      formSections: [
        {
          // title: 'Asset Id*',
          layout: 'complex',
          fields: [
            {
              type: 'package-fields',
              fields: ['AssetId', 'AssetsType']
            }
          ]
        },
        {
          title: 'Cable / Hardware*',
          layout: 'complex',
          fields: [
            {
              type: 'package-fields',
              fields: ['Brand', 'Model', 'SerialNumber', 'MacAddress', 'Quantity']
            }
          ]
        },
        {
          title: 'Price & Contact*',
          layout: 'complex',
          fields: [
            {
              type: 'package-fields',
              fields: ['Price', 'Cellno']
            }
          ]
        },
        {
          // title: 'Location & Status',
          layout: 'complex',
          fields: [
            {
              type: 'form-row',
              fields: ['LocationType', 'AssetsStatus']
            }
          ]
        },
                  {
              type: 'full',
              fields: ['PurchaseDate']
            },
        {
          // title: 'Purchase / Warranty Details*',
          layout: 'complex',
          fields: [
  
            {
              type: 'package-fields',
              fields: ['VendorSupplier', 'InvoiceNumber']
            },
         
          ]
        },
           {
              type: 'full',
              fields: ['Warranty']
            },
        {
          // title: 'Remarks / Notes*',
          layout: 'full',
          fields: ['remarksNotes']
        }
      ]
    };
    
  // Define the form configuration inside the component
  export const pointOfSaleFields = {
    formTitle: 'Point of Sale Form',
    formFields: {
      saleId: { label: 'Sale ID', type: 'text', required: true, placeholder: 'Sale ID' },
      serviceNo: { label: 'Service No', type: 'text', required: false, placeholder: 'Service No' },
      invoiceNo: { label: 'Invoice No', type: 'text', required: true, placeholder: 'Invoice No*' },
      date: { label: 'Date*', type: 'date', required: true },
      time: { label: 'Time*', type: 'time', required: true },
      operatorCashier: { label: 'Operator / Cashier', type: 'text', required: true, placeholder: 'Operator / Cashier' },
      customerName: { label: 'Customer Name', type: 'text', required: false, placeholder: 'Customer Name', className: 'sub-input' },
      customerMobile: { label: 'Customer Mobile', type: 'tel', required: true, placeholder: 'Customer Mobile*', className: 'sub-input' },
      productService: { label: 'Product / Service', type: 'text', required: true, placeholder: 'Product / Service' },
      itemCode: { label: 'Item Code / SKU*', type: 'text', required: true, placeholder: 'Item Code / SKU*', className: 'sub-input' },
      quantity: { label: 'Quantity', type: 'number', required: true, placeholder: 'Quantity*', className: 'sub-input' },

      monthlyRecoveryTarget: { label: 'Monthly Recovery Target', type: 'text', required: true, placeholder: 'Monthly Recovery Target' },
      unitPrice: { label: 'Unit Price (PKR)', type: 'number', required: true, placeholder: 'Unit Price (PKR)*', className: 'sub-input' },
      discount: { label: 'Discount (PKR)', type: 'number', required: true, placeholder: 'Discount (PKR)*', className: 'sub-input' },
      tax: { label: 'Tax (PKR)', type: 'number', required: true, placeholder: 'Tax (PKR)*' },
      subtotal: { label: 'Subtotal (PKR)', type: 'number', required: true, placeholder: 'Subtotal (PKR)*' },
      total: { label: 'Total (PKR)', type: 'number', required: true, placeholder: 'Total (PKR)*' },
      paymentMethod: { 
        label: 'Payment Method', 
        type: 'select', 
        required: true,
        options: [
          { value: '', label: 'Payment Method', style: { color: 'gray' } },
          { value: 'cash', label: 'Cash' },
          { value: 'card', label: 'Card' },
          { value: 'bank', label: 'Bank Transfer' }
        ],
        style: { color: 'gray' }
      },
      payments: { label: 'Payments', type: 'number', required: false, placeholder: 'Payments' },
      transactionId: { label: 'Transaction ID', type: 'text', required: true, placeholder: 'Transaction ID*' },
     
      receivedBy: { label: 'Received By', type: 'text', required: false, placeholder: 'Received By' },
      inventoryUpdated: { 
        label: 'Inventory Updated', 
        type: 'select', 
        required: false,
        options: [
          { value: '', label: 'Inventory Updated (Yes/No)', style: { color: 'gray' } },
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ],
        style: { color: 'gray' }
      },
      remarksNotes: { label: 'Remarks/Notes', type: 'textarea', required: true, rows: 4, placeholder: 'Remarks/Notes' }
    },
    formSections: [
      {
        // title: 'Sale ID*',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['saleId', 'invoiceNo']
          }
        ]
      },
      {
        // title: 'Date & Time',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['date', 'time']
          }
        ]
      },
                {
            type: 'full',
            fields: ['operatorCashier']
          },
      {
        // title: 'Operator / Cashier*',
        layout: 'complex',
        fields: [

          {
            type: 'package-fields',
            fields: ['customerMobile', 'customerName']
          }
        ]
      },
                {
            type: 'full',
            fields: ['productService']
          },
      {
        // title: 'Product / Service*',
        
        layout: 'complex',
        fields: [

          {
            type: 'package-fields',
            fields: ['itemCode', 'quantity']
          }
        ]
      },
                {
            type: 'full',
            fields: ['monthlyRecoveryTarget']
          },
      {
        // title: 'Monthly Recovery Target*',
        layout: 'complex',
        fields: [

          {
            type: 'package-fields',
            fields: ['unitPrice', 'discount']
          }
        ]
      },

      {
        // title: 'Tax & Totals',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['tax', 'subtotal',]
          }
        ]
      },
                      {
            type: 'full',
            fields: ['total']
          },
      {
        // title: 'Payment Method*',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['paymentMethod', 'transactionId']
          }
        ]
      },
      {
        // title: 'Receipt & Inventory',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['inventoryUpdated', 'receivedBy']
          }
        ]
      },
      {
        // title: 'Additional Information',
        layout: 'complex',
        fields: [
          {
            type: 'package-fields',
            fields: ['serviceNo', 'approvedBy', 'balanceAfterEntry', 'payments', 'emissions']
          }
        ]
      },
      {
        // title: 'Remarks/Notes*',
        layout: 'full',
        fields: ['remarksNotes']
      }
    ]
  };
