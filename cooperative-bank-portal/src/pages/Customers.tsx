import { useState, useEffect, useMemo } from "react";
import { message, Typography } from "antd";
import { useSearchParams } from "react-router-dom";
import type { Customer } from "../types";
import api from "../apis/axios";
import Navbar from "../components/Navbar";
import { useTheme } from "../context/ThemeContext";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import ExcelJS from "exceljs";
import { Form } from "antd";
import CustomerFilterBar from "../components/customers/CustomerFilterBar";
import CustomerTable from "../components/customers/CustomerTable";
import CustomerModal from "../components/customers/CustomerModal";

const { Title, Text } = Typography;

function Customers() {
  const [searchParams] = useSearchParams();
  const branchId = searchParams.get("branchId") || "";
  const { isDark } = useTheme();
  const [branchName, setBranchName] = useState("");

  // State
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [saveLoading, setSaveLoading] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [form] = Form.useForm();

  useEffect(() => {
    fetchCustomers();
  }, [branchId]);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const [customersRes, branchRes] = await Promise.all([
        api.get(`/customers?branchId=${branchId}`),
        api.get(`/branches/${branchId}`),
      ]);
      setCustomers(customersRes.data);
      setBranchName(branchRes.data.name);
    } catch (err) {
      message.error("Failed to load customers");
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = useMemo(() => {
    return customers.filter((c) => {
      const matchesSearch =
        c.name.toLowerCase().includes(searchText.toLowerCase()) ||
        c.mobile.includes(searchText);
      const matchesStatus = statusFilter === "all" || c.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [customers, searchText, statusFilter]);

  const handleAdd = () => {
    setEditingCustomer(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    form.setFieldsValue(customer);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/customers/${id}`);
      message.success("Customer deleted successfully");
      fetchCustomers();
    } catch (err) {
      message.error("Failed to delete customer");
    }
  };

  const handleSave = async (values: Omit<Customer, "_id" | "branchId">) => {
    try {
      setSaveLoading(true);
      if (editingCustomer) {
        await api.put(`/customers/${editingCustomer._id}`, values);
        message.success("Customer updated successfully");
      } else {
        await api.post("/customers", { ...values, branchId });
        message.success("Customer added successfully");
      }
      setIsModalOpen(false);
      form.resetFields();
      fetchCustomers();
    } catch (err: any) {
      message.error(err.response?.data?.message || "Failed to save customer");
    } finally {
      setSaveLoading(false);
    }
  };

  const handleExportExcel = async () => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Customers");

    worksheet.columns = [
      { header: "Code", key: "code", width: 12 },
      { header: "Name", key: "name", width: 22 },
      { header: "Mobile", key: "mobile", width: 15 },
      { header: "Email", key: "email", width: 28 },
      { header: "Address", key: "address", width: 22 },
      { header: "Status", key: "status", width: 12 },
    ];

    worksheet.getRow(1).eachCell((cell) => {
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF185FA5" },
      };
      cell.font = {
        bold: true,
        color: { argb: "FFFFFFFF" },
        size: 11,
      };
      cell.alignment = { vertical: "middle", horizontal: "center" };
    });

    filteredCustomers.forEach((c) => {
      const row = worksheet.addRow({
        code: c.code,
        name: c.name,
        mobile: c.mobile,
        email: c.email,
        address: c.address,
        status: c.status.charAt(0).toUpperCase() + c.status.slice(1),
      });

      const statusCell = row.getCell("status");
      statusCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: {
          argb: c.status === "active" ? "FFD4EDDA" : "FFF1EFE8",
        },
      };
      statusCell.font = {
        color: {
          argb: c.status === "active" ? "FF3B6D11" : "FF5F5E5A",
        },
      };
      statusCell.alignment = { horizontal: "center" };
    });

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `customers_${branchId}.xlsx`;
    a.click();
    URL.revokeObjectURL(url);
    message.success("Excel exported successfully");
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Customer List", 14, 15);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Branch: ${branchName}`, 14, 23);
    doc.text(`Total: ${filteredCustomers.length} customers`, 14, 30);

    autoTable(doc, {
      startY: 36,
      head: [["Code", "Name", "Mobile", "Email", "Address", "Status"]],
      body: filteredCustomers.map((c) => [
        c.code,
        c.name,
        c.mobile,
        c.email,
        c.address,
        c.status.charAt(0).toUpperCase() + c.status.slice(1),
      ]),
      styles: { fontSize: 9 },
      headStyles: { fillColor: [24, 95, 165] },
    });

    doc.save(`customers_${branchName}.pdf`);
    message.success("PDF exported successfully");
  };

  return (
    <div
      style={{ minHeight: "100vh", background: isDark ? "#303030" : "#f0f2f5" }}
    >
      <Navbar />

      <div style={{ padding: 24, paddingTop: 80 }}>
        <div style={{ marginBottom: 20 }}>
          <Title level={4} style={{ margin: 0 }}>
            Customers
          </Title>
          <Text type="secondary">
            {branchName} — {filteredCustomers.length} customers found
          </Text>

            <CustomerFilterBar
          searchText={searchText}
          statusFilter={statusFilter}
          onSearchChange={setSearchText}
          onStatusChange={setStatusFilter}
          onExportExcel={handleExportExcel}
          onExportPDF={handleExportPDF}
          onAdd={handleAdd}
        />

        <CustomerTable
          customers={filteredCustomers}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <CustomerModal
          open={isModalOpen}
          editingCustomer={editingCustomer}
          form={form}
          saveLoading={saveLoading}
          onSave={handleSave}
          onCancel={() => {
            setIsModalOpen(false);
            form.resetFields();
          }}
        />
        </div>

      
      </div>
    </div>
  );
}

export default Customers;
