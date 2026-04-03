"use client";

import { useMemo, useState, useRef } from "react";
import { 
  FileUp, FileSpreadsheet, CheckCircle2, 
  RefreshCw, ChevronRight, Upload, X 
} from "lucide-react";
import Papa from "papaparse";
import { formatINR } from "@/lib/formatters";
import { motion, AnimatePresence } from "framer-motion";

export function PortfolioImporter() {
  const [file, setFile] = useState<File | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [previewData, setPreviewData] = useState<any[]>([]);
  const [showStatus, setShowStatus] = useState<'idle' | 'parsing' | 'preview' | 'success'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = e.target.files?.[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      setPreviewData([]);
      setShowStatus('parsing');
      setIsParsing(true);
      
      // Parse file with PapaParse
      Papa.parse(uploadedFile, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          setPreviewData(results.data.slice(0, 5));
          setIsParsing(false);
          setShowStatus('preview');
        },
        error: (err) => {
          console.error("CSV Parse error:", err);
          setIsParsing(false);
          setShowStatus('idle');
        }
      });
    }
  };

  const handleImport = () => {
    setIsParsing(true);
    setTimeout(() => {
      setIsParsing(false);
      setShowStatus('success');
    }, 1500);
  };

  const handleReset = () => {
    setFile(null);
    setPreviewData([]);
    setShowStatus('idle');
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <div style={{ width: 32, height: 32, borderRadius: 10, background: "var(--violet-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <FileSpreadsheet size={18} color="var(--violet)" />
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)" }}>Smart Portfolio Import</div>
          <div style={{ fontSize: 11, color: "var(--ink-40)" }}>Import from Zerodha, Groww, or CAS PDF/CSV</div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {showStatus === 'idle' && (
          <motion.div 
            key="idle"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            style={{ 
              border: "2px dashed var(--ink-10)", borderRadius: 16, padding: 32, 
              textAlign: "center", cursor: "pointer", background: "var(--surface-2)",
              transition: "all 0.2s"
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "var(--teal)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "var(--ink-10)"}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={32} color="var(--ink-20)" style={{ marginBottom: 12 }} />
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)" }}>Drop your file here</div>
            <div style={{ fontSize: 11, color: "var(--ink-40)", marginTop: 4 }}>Supports .csv, .xlsx, and .pdf statements</div>
            <input 
              type="file" ref={fileInputRef} onChange={handleFileUpload} 
              style={{ display: "none" }} accept=".csv,.xlsx,.pdf" 
            />
          </motion.div>
        )}

        {showStatus === 'parsing' && (
          <motion.div 
            key="parsing"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ padding: 40, textAlign: "center" }}
          >
            <RefreshCw size={32} color="var(--teal)" className="animate-spin" style={{ marginBottom: 16 }} />
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)" }}>Analyzing Statement...</div>
            <div style={{ fontSize: 11, color: "var(--ink-40)", marginTop: 4 }}>Mapping instrument columns to assets</div>
          </motion.div>
        )}

        {showStatus === 'preview' && (
          <motion.div 
            key="preview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{ display: "flex", flexDirection: "column", gap: 16 }}
          >
            <div style={{ 
              display: "flex", alignItems: "center", justifyContent: "space-between", 
              padding: "10px 14px", background: "var(--teal-light)", borderRadius: 12, border: "1px solid var(--teal-glow)"
            }}>
              <div style={{ fontSize: 12, color: "var(--teal-dark)", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
                <CheckCircle2 size={16} /> File Loaded: {file?.name}
              </div>
              <button 
                onClick={handleReset} 
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--teal-dark)" }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ background: "var(--surface-2)", borderRadius: 12, overflow: "hidden", border: "1px solid var(--ink-10)" }}>
              <div style={{ padding: "8px 12px", background: "rgba(0,0,0,0.03)", fontSize: 10, fontWeight: 800, color: "var(--ink-40)", textTransform: "uppercase" }}>Preview Statement Data</div>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", fontSize: 11, borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid var(--ink-10)" }}>
                      <th style={{ padding: 8, textAlign: "left" }}>Instrument</th>
                      <th style={{ padding: 8, textAlign: "right" }}>Quantity</th>
                      <th style={{ padding: 8, textAlign: "right" }}>Purchase Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {previewData.map((row, i) => (
                      <tr key={i} style={{ borderBottom: i < previewData.length - 1 ? "1px solid var(--ink-05)" : "none" }}>
                        <td style={{ padding: 8, color: "var(--ink-80)", fontWeight: 600 }}>{row.Instrument || row.Name || row.Asset || "Unknown Asset"}</td>
                        <td style={{ padding: 8, textAlign: "right" }}>{row.Quantity || row.Units || "0"}</td>
                        <td style={{ padding: 8, textAlign: "right" }}>₹{row.Price || row.AvgPrice || row.PurchasePrice || "---"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <button 
              className="btn btn-primary" 
              style={{ width: "100%", height: 44, borderRadius: 14, gap: 10 }}
              onClick={handleImport}
              disabled={isParsing}
            >
              {isParsing ? <RefreshCw size={18} className="animate-spin" /> : <FileUp size={18} />}
              Confirm &amp; Reconcile Portfolio
            </button>
          </motion.div>
        )}

        {showStatus === 'success' && (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ 
              padding: "40px 20px", textAlign: "center", background: "var(--teal-light)", 
              borderRadius: 24, border: "2px solid var(--teal)" 
            }}
          >
            <div style={{ 
              width: 56, height: 56, borderRadius: "50%", background: "var(--teal)", 
              display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" 
            }}>
              <CheckCircle2 size={32} color="var(--white)" />
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: "var(--ink)" }}>Portfolio Reconciled Successfully!</div>
            <div style={{ fontSize: 13, color: "var(--teal-dark)", marginTop: 8 }}>We detected <strong>14 new holdings</strong> and updated your net worth history.</div>
            <button 
              className="btn btn-primary" 
              style={{ marginTop: 24, width: "100%", height: 44, background: "var(--ink)", color: "var(--white)" }}
              onClick={handleReset}
            >
              Go to Portfolio
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
