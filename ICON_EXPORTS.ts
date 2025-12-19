/**
 * REACT-ICONS REFERENCE - ONLY USE ICONS LISTED HERE!
 *
 * This file documents ALL approved icons for use in this project.
 * Using icons NOT in this list causes: "Element type is invalid" error
 *
 * IMPORT PATTERN:
 * import { IconName } from 'lucide-react'
 * import { FiIconName } from 'react-icons/fi'
 *
 * CRITICAL: Icon names are CASE-SENSITIVE and EXACT!
 */

// =============================================================================
// PREFERRED: LUCIDE-REACT (Modern, consistent, well-maintained)
// =============================================================================
// import { IconName } from 'lucide-react'

// NAVIGATION & UI
// ChevronDown, ChevronUp, ChevronLeft, ChevronRight
// ArrowLeft, ArrowRight, ArrowUp, ArrowDown
// Menu, X, MoreHorizontal, MoreVertical
// Home, Settings, Search, Filter

// ACTIONS
// Plus, Minus, Check, X
// Edit, Trash2, Copy, Download, Upload
// RefreshCw, RefreshCcw, RotateCw, RotateCcw  // NOTE: "RefreshCw" NOT "Refresh"!
// Send, Share, Save, Bookmark
// Play, Pause, Square (stop), SkipForward, SkipBack

// STATUS & FEEDBACK
// Loader2 (animated spinner - use with className="animate-spin")
// CheckCircle, XCircle, AlertCircle, AlertTriangle, Info
// Clock, Calendar, Bell, BellOff

// CONTENT & DATA
// File, FileText, Folder, FolderOpen
// Image, Video, Music, Paperclip
// Database, Server, Cloud, CloudUpload, CloudDownload
// BarChart, LineChart, PieChart, TrendingUp, TrendingDown

// COMMUNICATION
// Mail, MessageSquare, MessageCircle, Phone
// User, Users, UserPlus, UserMinus
// Globe, Link, ExternalLink

// COMMERCE
// CreditCard, DollarSign, ShoppingCart, ShoppingBag, Package
// Receipt, Wallet, Banknote

// MISC
// Eye, EyeOff, Lock, Unlock, Key
// Sun, Moon, Star, Heart, ThumbsUp, ThumbsDown
// Zap, Award, Target, Flag
// Code, Terminal, Bug, Cpu, Wifi, WifiOff
// Maximize, Minimize, Fullscreen

// =============================================================================
// ALTERNATIVE: REACT-ICONS/FI (Feather Icons)
// =============================================================================
// import { FiIconName } from 'react-icons/fi'
//
// CRITICAL NAMING DIFFERENCES:
// - FiRefreshCw (NOT FiRefresh!)
// - FiRefreshCcw (counter-clockwise)
// - FiChevronDown, FiChevronUp, FiChevronLeft, FiChevronRight
// - FiArrowLeft, FiArrowRight, FiArrowUp, FiArrowDown
// - FiCheck, FiX, FiPlus, FiMinus
// - FiEdit2, FiTrash2, FiCopy, FiDownload, FiUpload
// - FiSearch, FiFilter, FiMenu, FiMoreHorizontal, FiMoreVertical
// - FiUser, FiUsers, FiMail, FiPhone, FiGlobe
// - FiFile, FiFolder, FiImage, FiVideo
// - FiSettings, FiHome, FiStar, FiHeart
// - FiEye, FiEyeOff, FiLock, FiUnlock
// - FiSun, FiMoon, FiCloud, FiCloudRain
// - FiAlertCircle, FiAlertTriangle, FiInfo, FiCheckCircle, FiXCircle
// - FiLoader (use with className="animate-spin")

// =============================================================================
// ALTERNATIVE: REACT-ICONS/HI (Hero Icons)
// =============================================================================
// import { HiIconName } from 'react-icons/hi'
// import { HiOutlineIconName } from 'react-icons/hi' (outline variants)
//
// HiHome, HiUser, HiUsers, HiMail, HiPhone
// HiSearch, HiMenu, HiX, HiCheck
// HiChevronDown, HiChevronUp, HiChevronLeft, HiChevronRight
// HiArrowLeft, HiArrowRight, HiArrowUp, HiArrowDown
// HiPencil, HiTrash, HiDownload, HiUpload
// HiEye, HiEyeOff, HiCog (settings)
// HiPlus, HiMinus, HiRefresh
// HiExclamation, HiExclamationCircle, HiInformationCircle, HiCheckCircle

// =============================================================================
// ALTERNATIVE: REACT-ICONS/LU (Lucide - same as lucide-react)
// =============================================================================
// import { LuIconName } from 'react-icons/lu'
// Same icons as lucide-react, just with Lu prefix

// =============================================================================
// ❌ ICONS THAT DO NOT EXIST (COMMON HALLUCINATIONS!)
// =============================================================================
// FiRefresh        ❌ USE: FiRefreshCw or RefreshCw
// FiReload         ❌ USE: FiRefreshCw or RefreshCw
// FiSpinner        ❌ USE: FiLoader or Loader2
// FiLoading        ❌ USE: FiLoader or Loader2
// Refresh          ❌ USE: RefreshCw or RefreshCcw
// Reload           ❌ USE: RefreshCw or RotateCw
// Spinner          ❌ USE: Loader2 with animate-spin
// Loading          ❌ USE: Loader2 with animate-spin
// FiClose          ❌ USE: FiX or X
// Close            ❌ USE: X
// FiAdd            ❌ USE: FiPlus or Plus
// Add              ❌ USE: Plus
// FiRemove         ❌ USE: FiMinus or Minus
// Remove           ❌ USE: Minus or Trash2
// FiDelete         ❌ USE: FiTrash2 or Trash2
// Delete           ❌ USE: Trash2
// FiBack           ❌ USE: FiArrowLeft or ArrowLeft
// Back             ❌ USE: ArrowLeft or ChevronLeft
// FiForward        ❌ USE: FiArrowRight or ArrowRight
// Forward          ❌ USE: ArrowRight or ChevronRight
// FiNext           ❌ USE: FiChevronRight or ChevronRight
// FiPrev           ❌ USE: FiChevronLeft or ChevronLeft
// FiPrevious       ❌ USE: FiChevronLeft or ChevronLeft
// FiDropdown       ❌ USE: FiChevronDown or ChevronDown
// Dropdown         ❌ USE: ChevronDown
// FiExpand         ❌ USE: FiMaximize or Maximize
// FiCollapse       ❌ USE: FiMinimize or Minimize
// FiDocument       ❌ USE: FiFile or FileText
// Document         ❌ USE: File or FileText
// FiAttachment     ❌ USE: FiPaperclip or Paperclip
// Attachment       ❌ USE: Paperclip
// FiNotification   ❌ USE: FiBell or Bell
// Notification     ❌ USE: Bell
// FiAlert          ❌ USE: FiAlertCircle or AlertCircle
// Alert            ❌ USE: AlertCircle or AlertTriangle
// FiWarning        ❌ USE: FiAlertTriangle or AlertTriangle
// Warning          ❌ USE: AlertTriangle
// FiSuccess        ❌ USE: FiCheckCircle or CheckCircle
// Success          ❌ USE: CheckCircle
// FiError          ❌ USE: FiXCircle or XCircle
// Error            ❌ USE: XCircle

// =============================================================================
// ⚠️ RULES TO PREVENT "Element type is invalid" ERRORS:
// =============================================================================
// 1. ONLY use icons listed above - NEVER guess icon names!
// 2. Icon names are CASE-SENSITIVE: "RefreshCw" NOT "refreshcw" or "REFRESHCW"
// 3. ALWAYS verify import matches usage: import { X } then use <X />
// 4. For loading spinners: <Loader2 className="animate-spin" />
// 5. Check prefix matches library: Fi* from 'react-icons/fi', Lu* from 'react-icons/lu'
// 6. When in doubt, use lucide-react (most reliable, no prefix needed)

// =============================================================================
// ✅ RECOMMENDED PATTERN FOR THIS PROJECT:
// =============================================================================
// Use ONLY lucide-react icons (no prefix, most reliable):
//
// import {
//   ChevronDown, ChevronUp, ChevronLeft, ChevronRight,
//   Plus, Minus, X, Check,
//   Search, Filter, Menu, MoreHorizontal,
//   Edit, Trash2, Copy, Download, Upload,
//   RefreshCw, Loader2,
//   User, Users, Mail, Phone,
//   Settings, Home, Star, Heart,
//   Eye, EyeOff, Lock, Unlock,
//   AlertCircle, CheckCircle, XCircle, Info,
//   File, FileText, Folder, Image,
//   ArrowLeft, ArrowRight, ArrowUp, ArrowDown,
//   ExternalLink, Link, Globe,
//   Calendar, Clock, Bell,
//   DollarSign, CreditCard, TrendingUp, TrendingDown
// } from 'lucide-react'

export {}
