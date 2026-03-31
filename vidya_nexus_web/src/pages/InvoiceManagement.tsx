import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  ArrowLeft,
  Plus,
  Search,
  Download,
  Eye,
  Send,
  X,
  FileText,
  TrendingUp,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import Card from '../components/Card';
import FormField, { Input, Select, Textarea } from '../components/FormField';
import Toast, { ToastType } from '../components/Toast';
import { invoiceService, studentService, staffService, Invoice, InvoiceItem } from '../lib/mockApi';
import { invoiceValidationSchema } from '../lib/validationSchemas';
import {
  calculateInvoiceTotal,
  getInvoiceStatusColor,
  formatCurrency,
  formatDate,
  generateQRCodeURL,
  downloadCSV,
  classNames,
} from '../lib/utils';
import { useAuth } from '../auth/useAuth';
import MaterialChart from '../components/charts/MaterialChart';

interface InvoiceFormData {
  recipient_type: string;
  recipient_id: string;
  recipient_name: string;
  items: Array<{
    description: string;
    category: string;
    quantity: number;
    unit_price: number;
    discount_percentage: number;
  }>;
  due_date: string;
  discount_percentage: number;
  notes: string;
  payment_method?: string;
}

export default function InvoiceManagement() {
  const navigate = useNavigate();
  const { hasPermission } = useAuth();
  const [activeTab, setActiveTab] = useState<'generate' | 'view' | 'reports'>('generate');
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [filteredInvoices, setFilteredInvoices] = useState<Invoice[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recipientOptions, setRecipientOptions] = useState<Array<{ value: string; label: string }>>([]);

  const canEdit = hasPermission('manageFaculty');
  const canView = hasPermission('viewReports') || canEdit;

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<InvoiceFormData>({
    resolver: yupResolver(invoiceValidationSchema),
    defaultValues: {
      recipient_type: 'student',
      items: [{ description: '', category: '', quantity: 1, unit_price: 0, discount_percentage: 0 }],
      discount_percentage: 0,
    },
  });

  const watchedRecipientType = watch('recipient_type');
  const watchedItems = watch('items');
  const watchedDiscountPercentage = watch('discount_percentage');

  useEffect(() => {
    if (canView) {
      loadInvoices();
    }
  }, [canView]);

  useEffect(() => {
    loadRecipients();
  }, [watchedRecipientType]);

  useEffect(() => {
    filterInvoices();
  }, [invoices, searchQuery, statusFilter]);

  const loadInvoices = async () => {
    try {
      const data = await invoiceService.getAll();
      setInvoices(data || []);
    } catch (error) {
      setToast({ message: 'Failed to load invoices', type: 'error' });
    }
  };

  const loadRecipients = async () => {
    try {
      if (watchedRecipientType === 'student') {
        const students = await studentService.getAll();
        setRecipientOptions(
          students.map((s) => ({
            value: s.id,
            label: `${s.full_name} (${s.student_id}) - Class ${s.class}`,
          }))
        );
      } else {
        const staff = await staffService.getAll();
        setRecipientOptions(
          staff.map((s) => ({
            value: s.id,
            label: `${s.full_name} (${s.staff_id}) - ${s.role}`,
          }))
        );
      }
    } catch (error) {
      setToast({ message: 'Failed to load recipients', type: 'error' });
    }
  };

  const filterInvoices = () => {
    let filtered = invoices;

    if (searchQuery) {
      filtered = filtered.filter(
        (inv) =>
          inv.invoice_no?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          inv.recipient_name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter((inv) => inv.status === statusFilter);
    }

    setFilteredInvoices(filtered);
  };

  const addItem = () => {
    const currentItems = watchedItems || [];
    setValue('items', [
      ...currentItems,
      { description: '', category: '', quantity: 1, unit_price: 0, discount_percentage: 0 },
    ]);
  };

  const removeItem = (index: number) => {
    const currentItems = watchedItems || [];
    setValue(
      'items',
      currentItems.filter((_, i) => i !== index)
    );
  };

  const calculateTotals = () => {
    return calculateInvoiceTotal(watchedItems || [], watchedDiscountPercentage || 0);
  };

  const onSubmit = async (data: InvoiceFormData) => {
    setIsSubmitting(true);

    try {
      const recipient = recipientOptions.find((r) => r.value === data.recipient_id);
      const totals = calculateTotals();

      const invoiceData: Omit<Invoice, 'id' | 'invoice_no' | 'created_at' | 'updated_at' | 'items'> = {
        recipient_type: data.recipient_type,
        recipient_id: data.recipient_id,
        recipient_name: recipient?.label.split('(')[0].trim() || 'Unknown',
        subtotal: totals.subtotal,
        discount_percentage: data.discount_percentage,
        discount_amount: totals.discount,
        tax_amount: 0,
        total_amount: totals.total,
        paid_amount: 0,
        balance: totals.total,
        due_date: data.due_date,
        notes: data.notes,
        status: 'pending',
        academic_year: '2024-2025',
        qr_code: generateQRCodeURL(`Invoice: ${Date.now()}`),
      };

      const invoiceItems: InvoiceItem[] = data.items.map((item) => ({
        invoice_id: '',
        description: item.description,
        category: item.category,
        quantity: item.quantity,
        unit_price: item.unit_price,
        discount_percentage: item.discount_percentage,
        line_total: item.quantity * item.unit_price * (1 - item.discount_percentage / 100),
      }));

      await invoiceService.create(invoiceData, invoiceItems);

      setToast({ message: 'Invoice created successfully!', type: 'success' });
      reset();
      loadInvoices();
      setActiveTab('view');
    } catch (error) {
      setToast({ message: 'Failed to create invoice', type: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePreview = () => {
    setShowPreview(true);
  };

  const exportInvoices = () => {
    const exportData = filteredInvoices.map((inv) => ({
      invoice_no: inv.invoice_no,
      recipient: inv.recipient_name,
      type: inv.recipient_type,
      total_amount: inv.total_amount,
      paid_amount: inv.paid_amount,
      balance: inv.balance,
      status: inv.status,
      due_date: inv.due_date,
      created_at: formatDate(inv.created_at!),
    }));

    downloadCSV(exportData, `invoices_${Date.now()}.csv`);
    setToast({ message: 'Invoices exported successfully', type: 'success' });
  };

  const getStatsData = () => {
    const totalPaid = invoices.filter((i) => i.status === 'paid').reduce((sum, i) => sum + i.total_amount, 0);
    const totalPending = invoices
      .filter((i) => i.status === 'pending' || i.status === 'partial')
      .reduce((sum, i) => sum + (i.balance || i.total_amount), 0);
    const totalOverdue = invoices.filter((i) => i.status === 'overdue').reduce((sum, i) => sum + i.balance!, 0);

    return {
      totalPaid,
      totalPending,
      totalOverdue,
      paidCount: invoices.filter((i) => i.status === 'paid').length,
      pendingCount: invoices.filter((i) => i.status === 'pending' || i.status === 'partial').length,
      overdueCount: invoices.filter((i) => i.status === 'overdue').length,
    };
  };

  const stats = getStatsData();

  const paymentDistribution = useMemo(
    () => ({
      type: 'doughnut' as const,
      labels: ['Paid', 'Pending', 'Overdue'],
      datasets: [
        {
          label: 'Invoice Status',
          data: [stats.totalPaid, stats.totalPending, stats.totalOverdue],
          backgroundColor: ['rgba(32, 201, 151, 0.88)', 'rgba(255, 193, 7, 0.9)', 'rgba(220, 53, 69, 0.9)'],
        },
      ],
    }),
    [stats.totalPaid, stats.totalPending, stats.totalOverdue],
  );

  const monthlyCollections = useMemo(
    () => ({
      type: 'line' as const,
      labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
      datasets: [
        {
          label: 'Paid',
          data: [12, 16, 19, 18, 22, 24].map((value) => value * 10_000),
          backgroundColor: 'rgba(32, 201, 151, 0.9)',
          borderColor: '#20C997',
        },
        {
          label: 'Pending',
          data: [6, 7, 5, 4, 5, 3].map((value) => value * 10_000),
          backgroundColor: 'rgba(255, 193, 7, 0.85)',
          borderColor: '#FFC107',
        },
      ],
    }),
    [],
  );
  const totals = calculateTotals();

  if (!canView) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] p-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>
          <Card>
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Access Restricted</h2>
              <p className="text-gray-600">You don't have permission to access invoice management.</p>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-6">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Dashboard</span>
        </button>

        <Breadcrumb
          items={[
            { label: 'Dashboard', href: '#' },
            { label: 'Fees', href: '#' },
            { label: 'Invoice Management' },
          ]}
        />

        <div className="flex items-center justify-between mt-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Invoice Management</h1>
        </div>

        <div className="flex items-center gap-2 mb-6 border-b border-gray-200">
          {['generate', 'view', 'reports'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as typeof activeTab)}
              className={classNames(
                'px-6 py-3 font-medium capitalize transition-colors',
                activeTab === tab
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'generate' && canEdit && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <h2 className="text-xl font-bold text-gray-800 mb-6">Generate New Invoice</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField label="Recipient Type" required error={errors.recipient_type?.message}>
                      <Select
                        {...register('recipient_type')}
                        error={!!errors.recipient_type}
                        options={[
                          { value: 'student', label: 'Student' },
                          { value: 'staff', label: 'Staff' },
                        ]}
                      />
                    </FormField>

                    <FormField label="Recipient" required error={errors.recipient_id?.message}>
                      <Select
                        {...register('recipient_id')}
                        error={!!errors.recipient_id}
                        options={recipientOptions}
                      />
                    </FormField>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">Fee Items</h3>
                      <button
                        type="button"
                        onClick={addItem}
                        className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                      >
                        <Plus className="w-4 h-4" />
                        Add Item
                      </button>
                    </div>

                    <div className="space-y-4">
                      {watchedItems?.map((_, index) => (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <FormField
                              label="Description"
                              required
                              error={errors.items?.[index]?.description?.message}
                            >
                              <Input
                                {...register(`items.${index}.description`)}
                                error={!!errors.items?.[index]?.description}
                                placeholder="Tuition Fee, Lab Fee, etc."
                              />
                            </FormField>

                            <FormField label="Category" required error={errors.items?.[index]?.category?.message}>
                              <Select
                                {...register(`items.${index}.category`)}
                                error={!!errors.items?.[index]?.category}
                                options={[
                                  { value: 'academic', label: 'Academic' },
                                  { value: 'non-academic', label: 'Non-Academic' },
                                  { value: 'transport', label: 'Transport' },
                                  { value: 'hostel', label: 'Hostel' },
                                  { value: 'exam', label: 'Exam' },
                                  { value: 'library', label: 'Library' },
                                  { value: 'sports', label: 'Sports' },
                                  { value: 'other', label: 'Other' },
                                ]}
                              />
                            </FormField>
                          </div>

                          <div className="grid grid-cols-3 gap-4">
                            <FormField label="Quantity" required error={errors.items?.[index]?.quantity?.message}>
                              <Input
                                {...register(`items.${index}.quantity`)}
                                type="number"
                                min="1"
                                error={!!errors.items?.[index]?.quantity}
                              />
                            </FormField>

                            <FormField
                              label="Unit Price (₹)"
                              required
                              error={errors.items?.[index]?.unit_price?.message}
                            >
                              <Input
                                {...register(`items.${index}.unit_price`)}
                                type="number"
                                min="0"
                                step="0.01"
                                error={!!errors.items?.[index]?.unit_price}
                              />
                            </FormField>

                            <FormField label="Discount (%)" error={errors.items?.[index]?.discount_percentage?.message}>
                              <Input
                                {...register(`items.${index}.discount_percentage`)}
                                type="number"
                                min="0"
                                max="100"
                                step="0.1"
                                error={!!errors.items?.[index]?.discount_percentage}
                              />
                            </FormField>
                          </div>

                          {watchedItems.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeItem(index)}
                              className="mt-3 text-red-600 hover:text-red-700 text-sm flex items-center gap-1"
                            >
                              <X className="w-4 h-4" />
                              Remove Item
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField label="Overall Discount (%)" error={errors.discount_percentage?.message}>
                      <Input
                        {...register('discount_percentage')}
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        error={!!errors.discount_percentage}
                      />
                    </FormField>

                    <FormField label="Due Date" required error={errors.due_date?.message}>
                      <Input {...register('due_date')} type="date" error={!!errors.due_date} />
                    </FormField>
                  </div>

                  <FormField label="Notes" error={errors.notes?.message}>
                    <Textarea
                      {...register('notes')}
                      error={!!errors.notes}
                      placeholder="Additional notes or instructions..."
                      rows={3}
                    />
                  </FormField>

                  <div className="flex gap-3 pt-6 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={handlePreview}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Eye className="w-5 h-5" />
                      Preview
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Generating...
                        </>
                      ) : (
                        <>
                          <FileText className="w-5 h-5" />
                          Generate Invoice
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </Card>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Invoice Summary</h3>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-semibold text-gray-800">{formatCurrency(totals.subtotal)}</span>
                  </div>

                  {totals.discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Discount:</span>
                      <span className="font-semibold text-red-600">-{formatCurrency(totals.discount)}</span>
                    </div>
                  )}

                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex justify-between">
                      <span className="text-lg font-bold text-gray-800">Total:</span>
                      <span className="text-lg font-bold text-blue-600">{formatCurrency(totals.total)}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-3 bg-blue-50 rounded-lg">
                  <p className="text-xs text-blue-800">
                    ℹ️ Invoice will be saved as pending status. You can update payment status later from the View
                    Invoices tab.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'view' && (
          <div>
            <Card className="mb-6">
              <div className="flex items-center gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search invoices by ID or recipient..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="partial">Partial</option>
                  <option value="overdue">Overdue</option>
                </select>

                <button
                  onClick={exportInvoices}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </Card>

            <Card>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left p-4 text-sm font-semibold text-gray-700">Invoice ID</th>
                      <th className="text-left p-4 text-sm font-semibold text-gray-700">Recipient</th>
                      <th className="text-left p-4 text-sm font-semibold text-gray-700">Amount</th>
                      <th className="text-left p-4 text-sm font-semibold text-gray-700">Status</th>
                      <th className="text-left p-4 text-sm font-semibold text-gray-700">Due Date</th>
                      <th className="text-left p-4 text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInvoices.map((invoice) => (
                      <tr key={invoice.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="p-4">
                          <span className="font-mono text-sm text-blue-600">{invoice.invoice_no}</span>
                        </td>
                        <td className="p-4">
                          <div>
                            <p className="font-medium text-gray-800">{invoice.recipient_name}</p>
                            <p className="text-sm text-gray-600 capitalize">{invoice.recipient_type}</p>
                          </div>
                        </td>
                        <td className="p-4">
                          <div>
                            <p className="font-semibold text-gray-800">{formatCurrency(invoice.total_amount)}</p>
                            {invoice.balance && invoice.balance > 0 && (
                              <p className="text-xs text-red-600">Balance: {formatCurrency(invoice.balance)}</p>
                            )}
                          </div>
                        </td>
                        <td className="p-4">
                          <span
                            className={classNames(
                              'px-3 py-1 rounded-full text-xs font-medium border capitalize',
                              getInvoiceStatusColor(invoice.status || 'pending')
                            )}
                          >
                            {invoice.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="text-sm text-gray-600">{formatDate(invoice.due_date)}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setSelectedInvoice(invoice)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                              title="Download PDF"
                            >
                              <Download className="w-4 h-4" />
                            </button>
                            <button
                              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                              title="Send Reminder"
                            >
                              <Send className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredInvoices.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <FileText className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                    <p>No invoices found</p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-teal-100 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Paid</p>
                    <p className="text-2xl font-bold text-gray-800">{formatCurrency(stats.totalPaid)}</p>
                    <p className="text-xs text-gray-500">{stats.paidCount} invoices</p>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-amber-100 rounded-lg">
                    <Clock className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Pending</p>
                    <p className="text-2xl font-bold text-gray-800">{formatCurrency(stats.totalPending)}</p>
                    <p className="text-xs text-gray-500">{stats.pendingCount} invoices</p>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-red-100 rounded-lg">
                    <AlertCircle className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Overdue</p>
                    <p className="text-2xl font-bold text-gray-800">{formatCurrency(stats.totalOverdue)}</p>
                    <p className="text-xs text-gray-500">{stats.overdueCount} invoices</p>
                  </div>
                </div>
              </Card>
            </div>

            <Card>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-800">Payment Distribution</h3>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">{stats.paidCount + stats.pendingCount + stats.overdueCount} invoices</span>
              </div>
              <div className="mt-4 h-72">
                <MaterialChart
                  {...paymentDistribution}
                  options={{ showLegend: true }}
                />
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-800">Monthly Collections</h3>
                <span className="text-xs font-semibold text-teal-600">FY 2024-25</span>
              </div>
              <div className="mt-4 h-72">
                <MaterialChart
                  {...monthlyCollections}
                  options={{
                    maxValue: 300000,
                    formatValue: (value) => `₹${Math.round(value / 1000)}K`,
                  }}
                />
              </div>
            </Card>
          </div>
        )}

        {selectedInvoice && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-6">
            <Card className="max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Invoice Details</h2>
                  <p className="text-gray-600 font-mono">{selectedInvoice.invoice_no}</p>
                </div>
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Recipient</h3>
                  <p className="font-medium text-gray-800">{selectedInvoice.recipient_name}</p>
                  <p className="text-sm text-gray-600 capitalize">{selectedInvoice.recipient_type}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Payment Status</h3>
                  <span
                    className={classNames(
                      'inline-block px-3 py-1 rounded-full text-sm font-medium border capitalize',
                      getInvoiceStatusColor(selectedInvoice.status || 'pending')
                    )}
                  >
                    {selectedInvoice.status}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6 mb-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">Amount Details</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium">{formatCurrency(selectedInvoice.subtotal)}</span>
                  </div>
                  {selectedInvoice.discount_amount! > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Discount:</span>
                      <span className="text-red-600">-{formatCurrency(selectedInvoice.discount_amount!)}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-2 border-t border-gray-200">
                    <span className="font-bold">Total:</span>
                    <span className="font-bold text-blue-600">{formatCurrency(selectedInvoice.total_amount)}</span>
                  </div>
                  {selectedInvoice.paid_amount! > 0 && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Paid:</span>
                        <span className="text-teal-600">{formatCurrency(selectedInvoice.paid_amount!)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Balance:</span>
                        <span className="font-semibold text-red-600">{formatCurrency(selectedInvoice.balance!)}</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Issue Date:</span>
                    <p className="font-medium">{formatDate(selectedInvoice.issue_date!)}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Due Date:</span>
                    <p className="font-medium">{formatDate(selectedInvoice.due_date)}</p>
                  </div>
                </div>

                {selectedInvoice.notes && (
                  <div className="mt-4">
                    <span className="text-sm text-gray-600">Notes:</span>
                    <p className="text-gray-800 mt-1">{selectedInvoice.notes}</p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Send className="w-4 h-4" />
                  Send Email
                </button>
              </div>
            </Card>
          </div>
        )}

        {showPreview && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-6">
            <Card className="max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Invoice Preview</h2>
                <button
                  onClick={() => setShowPreview(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="border border-gray-300 rounded-lg p-8 bg-white">
                <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold text-blue-600 mb-2">Vidyanexus</h1>
                  <p className="text-gray-600">School Management System</p>
                </div>

                <div className="grid grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">Invoice To:</h3>
                    <p className="font-medium">
                      {recipientOptions.find((r) => r.value === watch('recipient_id'))?.label || 'Select recipient'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Invoice #: [Auto-generated]</p>
                    <p className="text-sm text-gray-600">Date: {formatDate(new Date().toISOString())}</p>
                    <p className="text-sm text-gray-600">Due: {formatDate(watch('due_date'))}</p>
                  </div>
                </div>

                <table className="w-full mb-8">
                  <thead>
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-2 text-sm font-semibold text-gray-700">Description</th>
                      <th className="text-right py-2 text-sm font-semibold text-gray-700">Qty</th>
                      <th className="text-right py-2 text-sm font-semibold text-gray-700">Price</th>
                      <th className="text-right py-2 text-sm font-semibold text-gray-700">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {watchedItems?.map((item, idx) => (
                      <tr key={idx} className="border-b border-gray-200">
                        <td className="py-3">
                          <p className="font-medium">{item.description || 'N/A'}</p>
                          <p className="text-xs text-gray-600 capitalize">{item.category}</p>
                        </td>
                        <td className="text-right py-3">{item.quantity}</td>
                        <td className="text-right py-3">{formatCurrency(item.unit_price)}</td>
                        <td className="text-right py-3">
                          {formatCurrency(item.quantity * item.unit_price * (1 - item.discount_percentage / 100))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="flex justify-end mb-8">
                  <div className="w-64 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="font-medium">{formatCurrency(totals.subtotal)}</span>
                    </div>
                    {totals.discount > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Discount:</span>
                        <span className="text-red-600">-{formatCurrency(totals.discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between pt-2 border-t-2 border-gray-300">
                      <span className="font-bold">Total:</span>
                      <span className="font-bold text-blue-600">{formatCurrency(totals.total)}</span>
                    </div>
                  </div>
                </div>

                {watch('notes') && (
                  <div className="border-t border-gray-200 pt-4">
                    <p className="text-sm font-semibold text-gray-700 mb-1">Notes:</p>
                    <p className="text-sm text-gray-600">{watch('notes')}</p>
                  </div>
                )}

                <div className="text-center mt-8 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500">Thank you for your payment!</p>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowPreview(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </Card>
          </div>
        )}
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
