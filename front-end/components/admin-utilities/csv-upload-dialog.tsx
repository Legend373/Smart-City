"use client";

import type React from "react";

import { useState } from "react";
import { Upload, Download, FileText, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useUtilityStore } from "@/stores/use-utility.store";

export function CSVUploadDialog() {
  const [open, setOpen] = useState(false);
  const [csvData, setCSVData] = useState("");
  const [error, setError] = useState("");
  const { uploadCSV, loading } = useUtilityStore();

  const handleDownloadSample = () => {
    const sampleCSV = `userId,userEmail,utilityType,amount,dueDate,billingPeriodStart,billingPeriodEnd,usage,unit
user123,john.doe@example.com,electricity,125.50,2025-02-15,2025-01-01,2025-01-31,450,kWh
user456,jane.smith@example.com,water,45.00,2025-02-15,2025-01-01,2025-01-31,5000,gallons
user789,bob.johnson@example.com,gas,78.25,2025-02-15,2025-01-01,2025-01-31,120,therms`;

    const blob = new Blob([sampleCSV], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sample-bills.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setCSVData(text);
      setError("");
    };
    reader.readAsText(file);
  };

  const handleUpload = async () => {
    if (!csvData.trim()) {
      setError("Please provide CSV data");
      return;
    }

    try {
      await uploadCSV(csvData);
      setOpen(false);
      setCSVData("");
      setError("");
    } catch (err: any) {
      setError(err.message || "Failed to upload CSV");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Upload className="mr-2 h-4 w-4" />
          Upload Bills CSV
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Upload Bills CSV</DialogTitle>
          <DialogDescription>
            Upload a CSV file containing bill information. Email reminders will
            be sent automatically to all users.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleDownloadSample}>
              <Download className="mr-2 h-4 w-4" />
              Download Sample CSV
            </Button>
            <label htmlFor="csv-file">
              <Button variant="outline" size="sm" asChild>
                <span>
                  <FileText className="mr-2 h-4 w-4" />
                  Choose File
                </span>
              </Button>
              <input
                id="csv-file"
                type="file"
                accept=".csv"
                className="hidden"
                onChange={handleFileUpload}
              />
            </label>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">
              CSV Data (or paste directly)
            </label>
            <Textarea
              value={csvData}
              onChange={(e) => setCSVData(e.target.value)}
              placeholder="userId,userEmail,utilityType,amount,dueDate,billingPeriodStart,billingPeriodEnd,usage,unit"
              className="font-mono text-xs min-h-[200px]"
            />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpload} disabled={loading}>
              {loading ? "Uploading..." : "Upload & Send Reminders"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
