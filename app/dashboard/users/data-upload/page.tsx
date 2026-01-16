"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { IconCloud } from "@tabler/icons-react"
import { FileUp, CircleCheckBig, Loader, Ban, X, Trash2, Upload } from "lucide-react"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ChangeEvent, useRef, useState, useEffect } from "react"
import { Progress } from "@/components/ui/progress"

function formatDateTime() {
  const date = new Date()
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  })
}

function getStatusBadge(status: string){
    switch (status) {
        case "SUCCESS":
            return (
            <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-800">
                <CircleCheckBig className="mr-1 h-3 w-3" /> Success
            </Badge>
            )
        case "PROCESSING":
            return (
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-blue-800">
                <Loader className="mr-1 h-3 w-3 animate-spin" /> Processing
            </Badge>
            )
        case "FAILED":
            return (
            <Badge variant="secondary" className="bg-red-100 text-red-800 border-red-800">
                <Ban className="mr-1 h-3 w-3" /> Failed
            </Badge>
            )
        default:
            return (
            <Badge variant="secondary">
                {status}
            </Badge>
            )
        }
}

// Define the type for file upload
interface UploadFile {
  id: string;
  file: File;
  name: string;
  size: string;
  status: 'parsing' | 'ready_to_upload' | 'uploading' | 'processing' | 'success' | 'failed';
  progress: number;
  error?: string;
  timeoutIds?: NodeJS.Timeout[];
  activityId?: string; // Track if this file has been added to activities
}

// Define the type for recent activity
interface RecentActivity {
  id: string;
  fileName: string;
  size: string;
  uploadedAt: string;
  status: 'SUCCESS' | 'PROCESSING' | 'FAILED';
}

// Helper function to format file size
function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

// Allowed file types
const ALLOWED_FILE_TYPES = [
  'text/csv',
  'application/json',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.apache.parquet',
  'application/octet-stream'
]

// Allowed file extensions
const ALLOWED_EXTENSIONS = ['.csv', '.json', '.xls', '.xlsx', '.parquet']

// Max file size in bytes (50MB)
const MAX_FILE_SIZE = 50 * 1024 * 1024

export default function DataUploadPage() {
    const [currentPage, setCurrentPage] = useState(1)
    const [rowsPerPage, setRowsPerPage] = useState(10)
    const [uploadFiles, setUploadFiles] = useState<UploadFile[]>([])
    const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([])
    const [uploadError, setUploadError] = useState<string | null>(null)
    const [dragOver, setDragOver] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    // Calculate paginated data
    const totalRows = recentActivities.length
    const totalPages = Math.ceil(totalRows/rowsPerPage)
    const startIndex = (currentPage - 1) * rowsPerPage
    const endIndex = startIndex + rowsPerPage
    const currentRows = recentActivities.slice(startIndex, endIndex)
    
    // Navigation functions
    const nextPage = () => {
        if (currentPage < totalPages){
            setCurrentPage(currentPage + 1)
        }
    }

    const prevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1)
        }
    }

    // Validate file
    const validateFile = (file: File): { valid: boolean; error?: string } => {
        // Check if there's already a file being processed
        if (uploadFiles.length > 0) {
            return {
                valid: false,
                error: 'Only one file can be uploaded at a time'
            }
        }

        const isValidType = ALLOWED_FILE_TYPES.includes(file.type) || 
        ALLOWED_EXTENSIONS.some(ext => file.name.toLowerCase().endsWith(ext))
        
        if (!isValidType) {
        return {
            valid: false,
            error: `File type not allowed. Allowed types: ${ALLOWED_EXTENSIONS.join(', ')}`
        }
        }

        if (file.size > MAX_FILE_SIZE) {
        return {
            valid: false,
            error: `File too large. Maximum size is ${formatFileSize(MAX_FILE_SIZE)}`
        }
        }

        return { valid: true }
    }

    // Add or update file in recent activities
    const updateRecentActivity = (file: UploadFile, status: 'SUCCESS' | 'FAILED') => {
        const activityId = file.activityId || `activity_${Date.now()}`
        
        setRecentActivities(prev => {
            // Check if this file already has an activity entry
            const existingIndex = prev.findIndex(a => a.id === activityId)
            
            if (existingIndex >= 0) {
                // Update existing entry
                const updated = [...prev]
                updated[existingIndex] = {
                    ...updated[existingIndex],
                    status
                }
                return updated
            } else {
                // Create new entry
                const newActivity: RecentActivity = {
                    id: activityId,
                    fileName: file.name,
                    size: file.size,
                    uploadedAt: formatDateTime(),
                    status
                }
                return [newActivity, ...prev]
            }
        })

        // Store the activity ID in the upload file
        if (!file.activityId) {
            setUploadFiles(prev => prev.map(f => 
                f.id === file.id 
                ? { ...f, activityId } 
                : f
            ))
        }
    }

    // Handle file selection
    const handleFileSelect = async (event: ChangeEvent<HTMLInputElement>) => {
        setUploadError(null)
        const files = event.target.files
        if (!files || files.length === 0) return

        // Only take the first file
        const file = files[0]
        const validation = validateFile(file)

        if (validation.valid) {
            const newUpload: UploadFile = {
                id: `upload_${Date.now()}`,
                file,
                name: file.name,
                size: formatFileSize(file.size),
                status: 'parsing',
                progress: 0
            }
            
            setUploadFiles([newUpload])
            parseFile(newUpload)
        } else {
            setUploadError(validation.error || 'Invalid file')
        }

        // Reset file input
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
    }

    // Parse file (simulated)
    const parseFile = async (file: UploadFile) => {
        try {
            // Simulate parsing delay
            const timeoutId = setTimeout(() => {
                setUploadFiles(prev => prev.map(f => 
                    f.id === file.id 
                    ? { 
                        ...f, 
                        status: 'ready_to_upload', 
                        progress: 25,
                        timeoutIds: f.timeoutIds ? [...f.timeoutIds, timeoutId] : [timeoutId]
                    } 
                    : f
                ));
            }, 1000);
            
            // Store the timeout ID
            setUploadFiles(prev => prev.map(f => 
                f.id === file.id 
                ? { 
                    ...f, 
                    timeoutIds: [timeoutId] 
                } 
                : f
            ));
            
        } catch (error) {
            setUploadFiles(prev => prev.map(f => 
                f.id === file.id 
                ? { 
                    ...f, 
                    status: 'failed', 
                    error: 'Failed to parse file',
                    progress: 0
                } 
                : f
            ));
            
            // Add to activities as failed
            updateRecentActivity(file, 'FAILED')
        }
    }

    // Start upload process
    const startUploadProcess = async (fileId: string) => {
        const file = uploadFiles.find(f => f.id === fileId);
        if (!file) return;

        // Clear any existing timeouts for this file
        if (file?.timeoutIds) {
            file.timeoutIds.forEach(id => clearTimeout(id));
        }

        setUploadFiles(prev => prev.map(f => 
            f.id === fileId 
            ? { ...f, status: 'uploading', progress: 50, timeoutIds: [] } 
            : f
        ));

        // Simulate upload steps with timeouts that can be cancelled
        const uploadSteps = [
            { status: 'uploading', progress: 50, delay: 1500 },
            { status: 'processing', progress: 75, delay: 2000 },
            { status: 'processing', progress: 85, delay: 1000 },
            { status: 'processing', progress: 95, delay: 1500 },
        ];

        const timeoutIds: NodeJS.Timeout[] = [];
        
        for (let i = 0; i < uploadSteps.length; i++) {
            const step = uploadSteps[i];
            const timeoutId = setTimeout(() => {
                setUploadFiles(prev => prev.map(f => 
                    f.id === fileId 
                    ? { 
                        ...f, 
                        status: step.status as any, 
                        progress: step.progress 
                    } 
                    : f
                ));

                // If this is the last step, mark as success
                if (i === uploadSteps.length - 1) {
                    const finalTimeoutId = setTimeout(() => {
                        setUploadFiles(prev => prev.map(f => {
                            if (f.id === fileId) {
                                // Update activity to SUCCESS
                                updateRecentActivity(f, 'SUCCESS')
                                return { ...f, status: 'success', progress: 100 }
                            }
                            return f
                        }));
                    }, 100);
                    timeoutIds.push(finalTimeoutId);
                }
            }, uploadSteps.slice(0, i + 1).reduce((sum, s) => sum + s.delay, 0));

            timeoutIds.push(timeoutId);
        }

        // Store timeout IDs for potential cancellation
        setUploadFiles(prev => prev.map(f => 
            f.id === fileId 
            ? { ...f, timeoutIds } 
            : f
        ));
    }

    // Cancel upload process
    const cancelUpload = (fileId: string) => {
        const file = uploadFiles.find(f => f.id === fileId);
        if (!file) return;
        
        // Clear all timeouts for this file
        if (file?.timeoutIds) {
            file.timeoutIds.forEach(id => clearTimeout(id));
        }

        // Update activity to FAILED
        updateRecentActivity(file, 'FAILED')

        // Remove the file from upload list
        setUploadFiles(prev => prev.filter(f => f.id !== fileId))
    }

    // Handle drag and drop
    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setDragOver(true)
    }

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault()
        setDragOver(false)
    }

    const handleDrop = async (e: React.DragEvent) => {
        e.preventDefault()
        setDragOver(false)
        setUploadError(null)

        const files = Array.from(e.dataTransfer.files)
        if (files.length === 0) return

        // Only take the first file
        const file = files[0]
        const validation = validateFile(file)

        if (validation.valid) {
            const newUpload: UploadFile = {
                id: `upload_${Date.now()}`,
                file,
                name: file.name,
                size: formatFileSize(file.size),
                status: 'parsing',
                progress: 0
            }
            
            setUploadFiles([newUpload])
            parseFile(newUpload)
        } else {
            setUploadError(validation.error || 'Invalid file')
        }
    }

    // Remove file from upload list
    const removeFile = (id: string) => {
        const file = uploadFiles.find(f => f.id === id);
        if (!file) return;
        
        // Clear any timeouts before removing
        if (file?.timeoutIds) {
            file.timeoutIds.forEach(id => clearTimeout(id));
        }
        
        // Only mark as failed if it was actually being uploaded/processed
        // (not if it was just ready_to_upload or parsing)
        if (['uploading', 'processing'].includes(file.status)) {
            updateRecentActivity(file, 'FAILED')
        }
        
        setUploadFiles(prev => prev.filter(file => file.id !== id))
    }

    // Trigger file input click
    const triggerFileInput = () => {
        fileInputRef.current?.click()
    }

    // Get status icon
    const getStatusIcon = (status: UploadFile['status']) => {
        switch (status) {
            case 'parsing':
                return <Loader className="h-5 w-5 text-blue-600 animate-spin" />
            case 'ready_to_upload':
                return <CircleCheckBig className="h-5 w-5 text-green-600" />
            case 'uploading':
                return <Upload className="h-5 w-5 text-blue-600 animate-pulse" />
            case 'processing':
                return <Loader className="h-5 w-5 text-yellow-600 animate-spin" />
            case 'success':
                return <CircleCheckBig className="h-5 w-5 text-green-600" />
            case 'failed':
                return <Ban className="h-5 w-5 text-red-600" />
            default:
                return <FileUp className="h-5 w-5" />
        }
    }

    // Get status text
    const getStatusText = (status: UploadFile['status']) => {
        switch (status) {
            case 'parsing': return 'Parsing file...'
            case 'ready_to_upload': return 'Ready to upload'
            case 'uploading': return 'Uploading to ADLS Gen2...'
            case 'processing': return 'Processing data...'
            case 'success': return 'Upload successful'
            case 'failed': return 'Upload failed'
            default: return status
        }
    }

    return (
        <div className="grid m-7 gap-7">
            <Card className="p-7">
                {/* Hidden file input - single file only */}
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    className="hidden"
                    accept=".csv,.json,.xls,.xlsx,.parquet"
                />

                {/* Upload Area with Drag & Drop */}
                <Empty 
                    className={`border-2 border-dashed transition-colors ${dragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    <EmptyHeader>
                        <EmptyMedia variant="icon">
                        <IconCloud className={`h-12 w-12 ${dragOver ? 'text-blue-500' : 'text-gray-400'}`} />
                        </EmptyMedia>
                        <EmptyTitle>Upload File</EmptyTitle>
                        <EmptyDescription>
                        CSV, JSON, .xls, .xlsx, .parquet (max 50MB)
                        <br />
                        <span className="text-sm text-gray-500">Drag & drop a file here or click to browse</span>
                        {uploadFiles.length > 0 && (
                            <span className="text-xs text-amber-600 block mt-1">
                                ⚠️ Only one file can be uploaded at a time
                            </span>
                        )}
                        </EmptyDescription>
                    </EmptyHeader>
                    <EmptyContent>
                        <Button 
                        variant="outline" 
                        size="sm"
                        onClick={triggerFileInput}
                        disabled={uploadFiles.length > 0}
                        >
                        Select File
                        </Button>
                    </EmptyContent>
                </Empty>

                {/* Error feedback */}
                {uploadError && (
                    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                        <div className="flex items-center text-red-800">
                            <Ban className="h-4 w-4 mr-2" />
                            <span className="text-sm font-medium">{uploadError}</span>
                        </div>
                    </div>
                )}

                {/* File Upload Items - Only show when there are files */}
                {uploadFiles.length > 0 && (
                <div className="mt-6 space-y-4">
                    <h3 className="text-sm font-medium text-gray-700">Current Upload</h3>
                    {uploadFiles.map((uploadFile) => (
                    <Item key={uploadFile.id} variant="outline" className="relative">
                        <ItemMedia variant="icon">
                            {getStatusIcon(uploadFile.status)}
                        </ItemMedia>
                        <ItemContent>
                            <ItemTitle className="truncate">{uploadFile.name}</ItemTitle>
                            <ItemDescription>
                                <span>
                                    {uploadFile.size} • {getStatusText(uploadFile.status)}
                                </span>
                                {uploadFile.error && (
                                    <span className="text-xs text-red-600 block mt-1">
                                        ⚠️ {uploadFile.error}
                                    </span>
                                )}
                            </ItemDescription>
                            {['parsing', 'uploading', 'processing'].includes(uploadFile.status) && (
                                <div className="mt-2 w-full max-w-xs">
                                    <Progress value={uploadFile.progress} className="h-2" />
                                </div>
                            )}
                        </ItemContent>
                        <ItemActions className="flex items-center gap-2">
                            {uploadFile.status === 'ready_to_upload' && (
                                <Button
                                    variant="default"
                                    size="sm"
                                    onClick={() => startUploadProcess(uploadFile.id)}
                                >
                                    <Upload className="h-4 w-4 mr-1" /> Upload
                                </Button>
                            )}
                            {['uploading', 'processing'].includes(uploadFile.status) && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => cancelUpload(uploadFile.id)}
                                >
                                    <X className="h-4 w-4 mr-1" /> Cancel
                                </Button>
                            )}
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFile(uploadFile.id)}
                            >
                                <Trash2 className="h-4 w-4 mr-1" /> Remove
                            </Button>
                        </ItemActions>
                    </Item>
                    ))}
                </div>
                )}
            </Card>

            <h1 className="font-bold">Recent Activities</h1>
            <div className="overflow-hidden rounded-md border px-5 py-2">
                {recentActivities.length > 0 ? (
                    <>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="font-bold">File name</TableHead>
                                    <TableHead className="font-bold">Size</TableHead>
                                    <TableHead className="font-bold">Date</TableHead>
                                    <TableHead className="font-bold">Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {currentRows.map((activity) => (
                                    <TableRow key={activity.id}>
                                        <TableCell className="font-medium">{activity.fileName}</TableCell>
                                        <TableCell>{activity.size}</TableCell>
                                        <TableCell>{activity.uploadedAt}</TableCell>
                                        <TableCell>{getStatusBadge(activity.status)}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        {/* Pagination Controls - Only show if there are pages */}
                        {totalPages > 1 && (
                            <div className="flex items-center justify-between my-4">
                                <div className="text-sm text-gray-500">
                                    Showing {startIndex + 1} to {Math.min(endIndex, totalRows)} of {totalRows} row(s)
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={prevPage}
                                    disabled={currentPage === 1}
                                    > Previous
                                    </Button>
                                    <span className="text-sm">
                                    Page {currentPage} of {totalPages}
                                    </span>
                                    <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={nextPage}
                                    disabled={currentPage === totalPages}
                                    > Next
                                    </Button>
                                </div>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="text-center py-8 text-gray-500">
                        <FileUp className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                        <p>No upload activities yet</p>
                        <p className="text-sm">Upload a file to see it here</p>
                    </div>
                )}
            </div>
        </div>
    )
}