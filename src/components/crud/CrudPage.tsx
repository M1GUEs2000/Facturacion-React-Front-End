import React, { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { PlusCircle, Loader2, Inbox } from "lucide-react";

import { SearchBar } from "../common/SearchBar";
import { Modal } from "../common/Modal";
import { DataTable, Column } from "../tablas/DataTable";

import { useSearch } from "../../hooks/useSearch";
import { NumeracionTablas } from "../tablas/NumeracionTablas";
import { useConfirm } from "../../components/notifications/useConfirm";

// ==========================================
// PROPS
// ==========================================

type CrudPageProps<T> = {

  title: string
  description: string

  data: T[]
  loading: boolean

  columns: Column[]

  keyField: keyof T

  refreshData?: () => Promise<void>

  createItem: (data: any) => Promise<any>
  updateItem: (data: any) => Promise<any>
  deleteItem: (key: any) => Promise<any>

  deleteResolver?: (row: T) => any   // 👈 NUEVO
  hideAdd?: boolean
  hideDelete?: boolean
  hideSearch?: boolean

  searchTransform?: (item: T, field: string) => string

  renderForm: (
    editingItem: T | null
  ) => React.ReactNode

  buildPayload: (
    form: HTMLFormElement,
    editingItem: T | null
  ) => any

  renderCell?: (
    row: T,
    column: Column
  ) => React.ReactNode
}

// ==========================================
// COMPONENT
// ==========================================

export function CrudPage<T extends Record<string, any>>(
  props: CrudPageProps<T>
) {
  const { confirm } = useConfirm();
  const {
    title,
    description,
    data,
    loading,
    columns,
    keyField,
    refreshData,
    createItem,
    updateItem,
    deleteItem,
    deleteResolver,
    hideAdd,
    hideDelete,
    hideSearch,
    searchTransform,
    renderForm,
    buildPayload,
    renderCell
  } = props;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<T | null>(null);

  // ==========================================
  // SEARCH
  // ==========================================

  const {
    searchQuery,
    setSearchQuery,
    searchCriteria,
    setSearchCriteria,
    filteredItems
  } = useSearch<T>(
    data,
    (item, query, criteria) => {

      const value = searchTransform
        ? searchTransform(item, criteria).toLowerCase()
        : String(item[criteria as keyof T] ?? "").toLowerCase();

      return value.includes(query.toLowerCase());

    }
  );

  // ==========================================
  // ADD
  // ==========================================

  const handleAdd = () => {

    setEditingItem(null);
    setIsModalOpen(true);

  };

  // ==========================================
  // EDIT
  // ==========================================

  const handleEdit = (row: T) => {

    setEditingItem(row);
    setIsModalOpen(true);

  };

  // ==========================================
  // DELETE
  // ==========================================

  const handleDelete = async (row: T) => {

    const ok = await confirm({
      title: "¿Eliminar registro?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      confirmText: "Sí, eliminar",
      cancelText: "No",
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#64748b"
    });

    if (!ok) return;

    const value = deleteResolver
      ? deleteResolver(row)
      : row[keyField];

    await deleteItem(value);
    await refreshData?.();

  };

  // ==========================================
  // SUBMIT
  // ==========================================

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();

    const form = e.currentTarget;

    const payload = buildPayload(
      form,
      editingItem
    );

    const result = editingItem
      ? await updateItem(payload)
      : await createItem(payload);

    if (result?.exito !== false) {
      setIsModalOpen(false);
      await refreshData?.();
    }

  };

  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize))

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    const end = start + pageSize
    return filteredItems.slice(start, end)
  }, [filteredItems, currentPage, pageSize])

  useEffect(() => {
    setCurrentPage(1)
  }, [filteredItems.length])

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  // ==========================================
  // UI
  // ==========================================

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full overflow-y-auto p-8"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-black">
              {title}
            </h2>

            <p className="text-slate-500">
              {description}
            </p>
          </div>

          {!hideAdd && (
            <button
              onClick={handleAdd}
              className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-lg"
            >
              <PlusCircle size={20} />
              Agregar
            </button>
          )}
        </div>

        {!hideSearch && (
          <SearchBar
            query={searchQuery}
            onQueryChange={setSearchQuery}
            criteria={searchCriteria}
            onCriteriaChange={setSearchCriteria}
            options={columns.map(col => ({
              value: col.key as string,
              label: col.label
            }))}
            placeholder="Buscar..."
          />
        )}

        {/* TABLA */}
        {loading ? (
          <div className="p-12 text-center">
            <Loader2 className="animate-spin mx-auto" />
          </div>
        ) : filteredItems.length > 0 ? (
          <div className="space-y-2">
            <NumeracionTablas
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />

            <DataTable
              columns={columns as any}
              data={paginatedItems}
              renderCell={renderCell as any}
              onEdit={handleEdit}
              onDelete={hideDelete ? undefined : handleDelete}
            />

            <NumeracionTablas
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        ) : (
          <div className="p-12 text-center text-slate-400">
            <Inbox size={40} className="mx-auto mb-2" />

            <p className="text-sm">
              No hay registros
            </p>
          </div>
        )}
      </div>

      {/* MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? "Editar" : "Crear"}
        className="w-[95vw] md:w-[60vw]"
        footer={
          <button
            type="submit"
            form="crud-form"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg font-medium transition-colors duration-150 cursor-pointer"
          >
            Guardar
          </button>
        }
      >
        <form
          id="crud-form"
          onSubmit={handleSubmit}
        >
          {renderForm(editingItem)}
        </form>
      </Modal>
    </motion.div>
  )

}

