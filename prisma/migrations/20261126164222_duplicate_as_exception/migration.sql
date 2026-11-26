-- DropIndex
DROP INDEX "Invoice_supplierId_invoiceNumber_key";

-- CreateIndex
CREATE INDEX "Invoice_supplierId_invoiceNumber_idx" ON "Invoice"("supplierId", "invoiceNumber");
