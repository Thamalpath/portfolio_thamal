"use client";

import React, {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  CheckCircle2,
  X,
  AppWindow,
  Maximize2,
  ZoomIn,
  ZoomOut,
  Lock,
} from "lucide-react";

// ============================================================================
// Types & Project Interfaces
// ============================================================================
export interface ProjectGalleryImage {
  src: string;
  title: string;
  caption: string;
  badge: string;
}

export interface ProjectModuleHighlight {
  title: string;
  category: string;
  features: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  categoryKey:
    | "all"
    | "enterprise"
    | "ecommerce"
    | "analytics"
    | "logistics"
    | "edtech"
    | "services";
  role: string;
  clientOrScope: string;
  summary: string;
  techStack: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  highlights: string[];
  architectureOverview: string;
  mockupType:
    | "ecommerce"
    | "distribution"
    | "hotel"
    | "school"
    | "analytics"
    | "microservice"
    | "security"
    | "pms";
  liveUrl?: string;
  githubUrl?: string;
  previewImage?: string;
  gallery?: ProjectGalleryImage[];
  modules?: ProjectModuleHighlight[];
}

// ============================================================================
// Projects Data (Sourced directly from Thamalpath's CV and LinkedIn Profile)
// ============================================================================
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "venpaa-crm-ecommerce",
    number: "01",
    title: "Venpaa All-in-One Bookstore ERP, CRM & eCommerce Management System",
    shortTitle: "Venpaa Enterprise ERP & CRM",
    category: "ENTERPRISE ERP, CRM & ECOMMERCE",
    categoryKey: "ecommerce",
    role: "Full-Stack Software Engineer & System Architect",
    clientOrScope: "Venpaa Multi-Branch Bookshop (Colombo & Jaffna)",
    summary:
      "All-in-one enterprise ERP, CRM, and multi-branch retail management ecosystem powering Venpaa's bookstore network and online eCommerce store. Engineered with Next.js 14 and Laravel 8, unifying 25+ mission-critical modules including catalog master records, Good Receive Notes (GRN), PO supply chain workflows, POS billing, COD reconciliation, and automated analytics.",
    previewImage: "/images/projects/venpaa-3d-preview.png?v=6",
    techStack: [
      "Next.js 14 (App Router)",
      "Laravel 8 REST API",
      "TypeScript",
      "MySQL (DBAL)",
      "Tailwind CSS",
      "Shadcn UI & Radix",
      "TanStack Table 8.20",
      "Spatie RBAC",
      "PayHere / Koko / Mintpay",
      "AWS S3 / Flysystem",
      "Maatwebsite Excel",
      "POS Thermal Printing",
    ],
    metrics: [
      { label: "12-Mo Revenue", value: "LKR 12.6M+" },
      { label: "Master Catalog", value: "3,450+ Books" },
      { label: "Authors / Publishers", value: "1,460+ Profiles" },
      { label: "ERP Subsystems", value: "25+ Modules" },
    ],
    highlights: [
      "Engineered an end-to-end multi-branch supply chain workflow: Purchase Orders (PO), Good Receive Notes (GRN), Accept Good Notes (AGN), inter-branch Transfer Good Notes (TGN), and Supplier Return Notes (SRN).",
      "Developed high-throughput POS Bills & Cashier management supporting thermal receipt printing, daily shift cash reconciliations, salesperson commission tracking, and multi-tier pricing.",
      "Integrated multi-channel order fulfillment tracking web, Android, and iOS store sales across PayHere, Koko Pay, Mintpay, and courier Cash-on-Delivery (COD) reconciliation.",
      "Built real-time executive analytics dashboards monitoring LKR 12.6M+ annual turnover, comparing in-store POS velocity (78%) versus online digital revenue (22%).",
      "Implemented granular enterprise Role-Based Access Control (RBAC) via Spatie Permissions, securing financial ledgers, inventory write-offs, and multi-user audit trails.",
    ],
    architectureOverview:
      "High-performance client-server ERP architecture: Next.js 14 (App Router) with TanStack Table and Radix UI components connecting to a secure Laravel 8 REST API authenticated via Sanctum. Features Spatie dynamic RBAC, automated daily database snapshots, multi-branch inventory bin-cards, and AWS S3 document storage.",
    mockupType: "ecommerce",
    liveUrl: "https://web.venpaa.lk/",
    // githubUrl: "https://github.com/Thamalpath",
    gallery: [
      {
        src: "/images/projects/venpaa2.png",
        title: "Executive Revenue & Analytics Command Center",
        caption:
          "Real-time revenue telemetry monitoring LKR 12.6M+ turnover, comparing in-store POS sales (78.1%) vs online revenue (21.9%) with monthly volume curves and master count metrics.",
        badge: "Executive Analytics",
      },
      {
        src: "/images/projects/venpaa3.png",
        title: "Supply Chain & Good Receive Note (GRN) Engine",
        caption:
          "Comprehensive procurement workflow linking Purchase Orders (PO), wholesale and retail pricing tiers, pack/unit calculations, free quantities, and automated stock ledger updates.",
        badge: "Procurement & GRN",
      },
      {
        src: "/images/projects/venpaa4.png",
        title: "eCommerce & Mobile Order Pipeline",
        caption:
          "Real-time fulfillment tracking orders across Web, Android, and iOS channels with Koko Pay, Mintpay, Card, and COD status reconciliation.",
        badge: "Order Fulfillment",
      },
      {
        src: "/images/projects/venpaa7.png",
        title: "POS Multi-Branch Bills & Cashier Management",
        caption:
          "Point-of-sale receipt audits across Colombo and Jaffna branches, tracking cashier shifts, tender types (Visa, Cash, Mintpay, COD), and net daily settlement summaries.",
        badge: "POS & Billing",
      },
      {
        src: "/images/projects/venpaa6.png",
        title: "Drag-and-Drop Visual Merchandising Studio",
        caption:
          "Interactive curation for featured kids' books, bestsellers, and new arrivals with instant drag-and-drop reordering synced live to the storefront.",
        badge: "E-Commerce CMS",
      },
      {
        src: "/images/projects/venpaa5.png",
        title: "Multi-Branch Store Configuration & Web CMS",
        caption:
          "Centralized branch control managing operating hours for Colombo and Jaffna stores, contact metadata, promotional announcements, and synchronized site banners.",
        badge: "Multi-Branch Admin",
      },
      {
        src: "/images/projects/venpaa1.png",
        title: "Multi-Branch Enterprise Authentication Gateway",
        caption:
          "Secure location-aware authentication gateway with branch location selection (Colombo / Jaffna), role verification, and session state guards.",
        badge: "Security & Auth",
      },
    ],
    modules: [
      {
        title: "Master Catalog & Bin-Card Management",
        category: "Catalog & Data",
        features: [
          "3,450+ Books, Magazines, and Stationery items cataloged with ISBN & Bin-card locations.",
          "1,280+ Authors and 180+ Publishers linked with royalty, discount, and bibliography records.",
          "Automated thermal barcode label generation supporting EAN/UPC scanners.",
          "Multi-tier price levels (Retail, Wholesale, Educational, VIP Discount levels).",
        ],
      },
      {
        title: "Complete Supply Chain & Logistics",
        category: "Inventory & Warehousing",
        features: [
          "Purchase Orders (PO) with supplier quote comparison and approval hierarchies.",
          "Good Receive Notes (GRN) with batch tracking, landed costs, and free-issue math.",
          "Accept Good Notes (AGN) for multi-stage warehouse receiving verification.",
          "Transfer Good Notes (TGN) & Returns (TGR) for seamless stock movement between Colombo and Jaffna branches.",
          "Supplier Return Notes (SRN) and Stock Adjustment write-offs.",
        ],
      },
      {
        title: "POS & Cashier Operations",
        category: "Point of Sale",
        features: [
          "Fast-response POS billing with 80mm thermal receipt printing and A4 invoices.",
          "Cashier session management: opening cash floats, shift handovers, and drawer balancing.",
          "Salesperson attribution and automated sales commission tracking.",
          "Dynamic discount engines supporting promotional codes, seasonal rules, and customer loyalty.",
        ],
      },
      {
        title: "Financial Accounting & COD Reconciliation",
        category: "Finance & Settlements",
        features: [
          "Cash-On-Delivery (COD) courier tracking, remittance verification, and reconciliation ledgers.",
          "Bank transfer payment verification with transaction slip matching.",
          "Customer payment receipts against credit accounts and corporate accounts.",
          "Payment Vouchers for supplier disbursements against validated GRNs.",
        ],
      },
      {
        title: "Business Intelligence & Automated Audits",
        category: "Reporting & Analytics",
        features: [
          "Real-time sales velocity monitoring across physical retail and digital storefronts.",
          "Inventory movement ledger with bin-card velocity and low-stock reorder triggers.",
          "Daily collection reports detailing cash, card, bank, and online payment methods.",
          "One-click Maatwebsite Excel exports for supplier audits and corporate tax filings.",
        ],
      },
      {
        title: "Security, RBAC & Cloud Architecture",
        category: "Infrastructure",
        features: [
          "Granular Role-Based Access Control (RBAC) via Spatie Permissions for 25+ modules.",
          "Laravel Sanctum token authentication with multi-branch location context.",
          "Automated daily MySQL database snapshots via Spatie Backup.",
          "AWS S3 & Flysystem integration for invoice PDFs, product covers, and receipts.",
        ],
      },
    ],
  },
  {
    id: "stockpilot-web-inventory",
    number: "02",
    title: "StockPilot — Enterprise Multi-Branch Web Inventory & Supply Chain ERP",
    shortTitle: "StockPilot Inventory ERP",
    category: "ENTERPRISE INVENTORY & SUPPLY CHAIN ERP",
    categoryKey: "enterprise",
    role: "Full-Stack Software Engineer & System Architect",
    clientOrScope: "Multi-Branch Warehousing, Retail & Distribution",
    summary:
      "Full-scale enterprise web inventory and supply chain ERP built with React 19, TypeScript, and Laravel 13, featuring an integrated API-key-powered AI Operations Chat Assistant. Unifies 22+ operational transaction workflows—spanning PO, QC inspection, GRN, inter-warehouse TGN/AGN transfers, product bundling, invoicing with credit-limit enforcement, and granular Spatie RBAC.",
    previewImage: "/images/projects/stockpilot-3d-preview.png?v=3",
    techStack: [
      "React 19",
      "TypeScript",
      "Laravel 13 REST API",
      "PHP 8.3",
      "MySQL",
      "Vite 8",
      "Tailwind CSS v4",
      "Shadcn UI & Base UI",
      "TanStack Table 8",
      "Spatie RBAC 8",
      "AI Chat (LLM API)",
      "DomPDF & Maatwebsite Excel",
    ],
    metrics: [
      { label: "Transaction Modules", value: "22+ Workflows" },
      { label: "Backend Services", value: "70+ Controllers" },
      { label: "Print Documents", value: "24+ Templates" },
      { label: "AI Chat Assist", value: "LLM API Key" },
    ],
    highlights: [
      "Architected an end-to-end procurement and quality pipeline: Purchase Orders (PO), Shipment Acknowledgements, Quality Control (QC) inspection notes, Goods Receive Notes (GRN), and Supplier Return Notes (SRN).",
      "Engineered multi-warehouse logistics with Transfer Goods Notes (TGN), Proforma TGN, security Gate Pass Notes, Showroom Requests, and toggleable Accept Goods Notes (AGN) for destination verification.",
      "Built advanced stock operations including Add/Reduce Stock Adjustments, Open Stock onboarding, Product Discard write-offs, Product Bargain approvals, Bundle Register & Issued Kits, and Product-to-Product SKU conversions.",
      "Developed complete commercial billing and ledger workflows: Quotations convertible to Sales Invoices with automated customer credit-limit checks, Advance Payments, Customer Receipts (Cash/Card/Bank/Cheque), Payment Vouchers, and Opening Balances.",
      "Integrated a permission-gated AI Chat Assistant directly in the Laravel backend via configurable LLM API keys, grounded in StockPilot's operational workflows to guide users step-by-step inside the app.",
      "Implemented persistent Unsaved Draft Sessions across open forms, Day-End processing, domain-based merchant branding, Desktop Device registration, visual privilege-tree RBAC via Spatie Permission 8, and full Activity Audit Logs.",
    ],
    architectureOverview:
      "Modular client-server enterprise architecture: a React 19 + TypeScript + Vite 8 SPA powered by TanStack Table, Base UI, and Tailwind CSS v4 communicating with a Laravel 13 (PHP 8.3) Sanctum REST API across 70+ controllers with Spatie Permission 8 RBAC, DomPDF/Excel reporting, and an isolated Laravel AI assistant service connected via configurable LLM API keys.",
    mockupType: "distribution",
    githubUrl: "https://github.com/Thamalpath",
    modules: [
      {
        title: "Master Catalog, Pricing & Barcode Pool",
        category: "Master Files",
        features: [
          "Product master with SKU/code generation, barcode scanning, variants (sizes, colors, style codes), and reorder-level alerts.",
          "Style Code Batch Edit for updating pricing and attributes across grouped product designs simultaneously.",
          "Pre-generated Barcode Pool, multi-tier Price Levels (Retail, Wholesale, Distributor, VIP), and global Product Settings.",
          "Centralized Customer (credit limits & credit periods), Supplier (payment terms & secondary vendors), Location, and Employee directories.",
        ],
      },
      {
        title: "Procurement, QC & Goods Receiving",
        category: "Supply Chain",
        features: [
          "Purchase Orders (PO) with draft saving, multi-stage approvals, PDF printing, and automated supplier emailing.",
          "Configurable Shipment Acknowledgement and Quality Control (QC) Notes recording accepted vs. rejected counts.",
          "Goods Receive Notes (GRN) auto-populated from approved POs with real-time stock updates, weighted cost averages, and direct-TGN support.",
          "Supplier Return Notes (SRN) and Product-to-Be-Return tracking with automatic stock and payable adjustments.",
        ],
      },
      {
        title: "Multi-Warehouse Transfers & Dispatch",
        category: "Logistics",
        features: [
          "Transfer Goods Notes (TGN) and Proforma TGN managing source-to-destination stock movement with In-Transit tracking.",
          "Toggleable Accept Goods Notes (AGN) requiring destination warehouse inspection before stock enters active balance.",
          "Printable Gate Pass Notes for vehicle dispatch security and Showroom Requests for retail branch replenishment.",
          "Stock Issue and Stock Received tracking for internal departmental and multi-location operations.",
        ],
      },
      {
        title: "Stock Control, Bundles & Conversions",
        category: "Inventory Operations",
        features: [
          "Stock Adjustments and Add/Reduce Stock reconciliation with discrepancy reason codes and Open Stock onboarding.",
          "Bundle Register and Bundled Product Issue for assembling multi-SKU combos and gift/hardware kits.",
          "Product-to-Product Transfer converting bulk SKUs into retail packs with full ledger traceability.",
          "Product Discard write-offs with managerial sign-off and Product Bargain negotiated discount approvals.",
        ],
      },
      {
        title: "Sales, Invoicing & Financial Ledgers",
        category: "Payments & Billing",
        features: [
          "Formal Quotations with validity tracking and one-click conversion into commercial Sales Invoices.",
          "Sales Invoices supporting A4 and thermal receipt print views with real-time customer credit-limit validation.",
          "Advance Payments, Customer Receipts (Cash, Card, Bank Transfer, Cheque allocation), and Supplier Payment Vouchers.",
          "Customer & Supplier Opening Balances, Creditor Statements, Inventory Reports, and Excel/PDF exports.",
        ],
      },
      {
        title: "AI Chat Assistant, RBAC & Platform UX",
        category: "Security & AI",
        features: [
          "Built-in permission-gated AI Chat Assistant handled via Laravel's AI service and configurable LLM API keys for step-by-step workflow guidance.",
          "Visual privilege-tree Role-Based Access Control (Spatie Permission 8) with Users, Roles, and fine-grained Permission matrices.",
          "Persistent Unsaved Sessions draft bar, Day-End modal, Desktop Device registration, and Light/Dark theme switching.",
          "Domain-based Merchant Branding, configurable operational flags (AGN / Acknowledgement), and comprehensive Activity Logs.",
        ],
      },
    ],
  },
  {
    id: "reporthub-crm-bi",
    number: "03",
    title: "ReportHub — Enterprise CRM Business Intelligence & Dynamic Reporting Platform",
    shortTitle: "ReportHub BI & Analytics",
    category: "BUSINESS INTELLIGENCE & REPORTING",
    categoryKey: "analytics",
    role: "Full-Stack Software Engineer & System Architect",
    clientOrScope: "MyRewards CRM Analytics & Multi-Industry BI",
    previewImage: "/images/projects/reporthub-3d-preview.png?v=3",
    summary:
      "Modern business intelligence and dynamic reporting suite built with Next.js 16, React 19, TypeScript, and Laravel 11 for MyRewards CRM. Combines a custom SQL query builder, parameterized report designer, natural-language AI report generator, interactive Recharts visualizations, full print/watermark studio, and styled Excel workbook exports.",
    techStack: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Laravel 11 REST API",
      "PHP 8.2",
      "MySQL",
      "Tailwind CSS v4",
      "Recharts 3",
      "Framer Motion",
      "Spatie RBAC 6",
      "ExcelJS & Maatwebsite Excel",
      "AI Reports & Chat (LLM API)",
    ],
    metrics: [
      { label: "Report Engine", value: "Dynamic SQL" },
      { label: "AI Analytics", value: "NL to Charts" },
      { label: "Export Suite", value: "Styled Excel & Print" },
      { label: "Access Control", value: "Spatie RBAC" },
    ],
    highlights: [
      "Engineered a natural-language AI Report Generator allowing executives to ask business questions in plain English and dynamically render interactive Recharts visualizations and tabular breakdowns.",
      "Built a syntax-highlighted SQL Query Builder and Parameterized Report Designer supporting custom report groups, dynamic filter attributes, saved layout designs, and instant route-bound report views.",
      "Developed specialized retail and financial dashboards including POS Sales Summaries, POS Collection Summaries, Monthly Purchase Charts, Product Stock Reports, and Customer/Transaction drilldowns.",
      "Created a full Document Print Preview & Export Studio featuring Page Setup toolbars, Zoom controls, customizable Watermark image uploads, and multi-sheet styled Excel exports via ExcelJS and Maatwebsite Excel.",
      "Integrated a permission-gated, rate-limited AI Analytics Chat Assistant with contextual prompt suggestions and Markdown formatting powered by configurable LLM API keys.",
      "Implemented multi-industry authentication with Laravel Sanctum 4 and granular Spatie Permission 6 RBAC governing users, roles, custom permissions, queries, reports, and print settings.",
    ],
    architectureOverview:
      "Decoupled business intelligence architecture: a Next.js 16 (App Router) + React 19 + TypeScript frontend featuring Recharts 3, Framer Motion, and client-side ExcelJS styling connected to a versioned Laravel 11 (`/api/v1`) Sanctum REST API with Spatie Permission 6 RBAC, parameterized SQL execution, and isolated Laravel AI report & chat services.",
    mockupType: "analytics",
    modules: [
      {
        title: "Dynamic SQL Query & Report Builder",
        category: "Report Engine",
        features: [
          "Syntax-highlighted SQL Query Editor with parameterized execution and instant tabular result previews.",
          "Reusable Report Attributes with dynamic option endpoints for searchable multi-filter report inputs.",
          "Hierarchical Report Groups dynamically populating the navigation sidebar per user role.",
          "Per-report visual layout and design persistence (`PUT /reports/{report}/design`) with route-based report rendering.",
        ],
      },
      {
        title: "AI Report Generator & Chat Assistant",
        category: "AI Intelligence",
        features: [
          "Natural-language AI Report page transforming business questions into dynamic Recharts charts and structured tables.",
          "Permission-gated, rate-limited AI Chat Assistant widget with smart prompt suggestions and rich Markdown output.",
          "Isolated Laravel AI services (`AiReportService` & `AiChatController`) configured via LLM API keys.",
          "Seamless integration with live sales, purchase, customer, and inventory analytics.",
        ],
      },
      {
        title: "Executive Dashboards & Retail Analytics",
        category: "Analytics",
        features: [
          "Executive dashboard with KPI stat cards and interactive Recharts revenue trend charts.",
          "Dedicated POS Sales Summary and POS Collection Summary views for multi-tender retail auditing.",
          "Monthly Purchase Summary charts and real-time Product Stock Reports with debounced filter suggestions.",
          "Drilldown views across Sales, Purchases, Products, and CRM Customers with server-side pagination.",
        ],
      },
      {
        title: "Print Preview Studio & Styled Excel Exports",
        category: "Publishing & Export",
        features: [
          "Interactive Document Preview modal with Page Setup, Zoom, Navigation, and Page Background toolbars.",
          "Centralized Print Settings with custom Watermark image upload, preview, and deletion endpoints.",
          "Formatted Excel workbook generation combining client-side ExcelJS / xlsx-js-style and backend Maatwebsite Excel.",
          "Light and Dark theme persistence with smooth Framer Motion transitions.",
        ],
      },
      {
        title: "Multi-Industry Auth & Granular RBAC",
        category: "Security",
        features: [
          "Multi-industry login flow secured via Laravel Sanctum 4 bearer token authentication.",
          "Full User, Role, and Permission management screens with assignable-permission matrices and instant role sync.",
          "Route-level and API-middleware permission guards covering queries, attributes, report groups, reports, and print settings.",
          "Dedicated Access Denied handling and role-filtered dynamic sidebar navigation.",
        ],
      },
    ],
  },
  {
    id: "venpa-online-api",
    number: "04",
    title: "Venpaa Online — Omnichannel E-Commerce & Mobile Application REST API",
    shortTitle: "Venpaa Commerce & Mobile API",
    category: "E-COMMERCE & MOBILE API",
    categoryKey: "ecommerce",
    role: "Lead Backend Engineer & API Architect",
    clientOrScope: "Venpaa Web Storefront & Mobile Apps (iOS / Android)",
    previewImage: "/images/projects/venpaa-api-3d-preview.png?v=1",
    summary:
      "High-throughput Node.js & Express 5 REST API powering Venpaa's online bookstore/retail storefront and native iOS/Android mobile applications. Unifies 31+ versioned API domains and 43 Sequelize MySQL models with PayHere, Mintpay, and Koko payment orchestration, Google & Apple Sign-In, Firebase Cloud Messaging push alerts, AWS S3 media storage, and automated dual-database ERP synchronization.",
    techStack: [
      "Node.js",
      "Express 5",
      "Sequelize ORM",
      "MySQL",
      "Zod 4",
      "JWT Auth",
      "Google & Apple Sign-In",
      "PayHere · Mintpay · Koko",
      "Firebase Admin (FCM)",
      "AWS S3",
      "Nodemailer & SMS",
      "Swagger / OpenAPI 3",
      "Node-Cron",
      "PM2",
    ],
    metrics: [
      { label: "API Domains", value: "31+ REST Modules" },
      { label: "Data Schema", value: "43 MySQL Models" },
      { label: "Payment Rails", value: "PayHere · Mintpay · Koko" },
      { label: "Background Ops", value: "ERP Sync & Cron Jobs" },
    ],
    highlights: [
      "Architected 31+ versioned /api/v1 REST endpoints with standardized JSON response envelopes, Zod 4 request validation, and interactive Swagger / OpenAPI 3 documentation (/api/docs).",
      "Engineered multi-gateway payment processing integrating PayHere, Mintpay (BNPL), Koko (BNPL), and Cash on Delivery (COD) with server-to-server webhook verification, dynamic COD value charges, and courier weight-based shipping calculations.",
      "Implemented omnichannel authentication supporting Email & Phone OTP verification, JWT sessions, Google Sign-In, Apple Sign-In, email change verification, password reset, and account deactivation.",
      "Built an automated dual-database ERP synchronization engine (node-cron) keeping online catalog, live stock levels, pricing, and discounts continuously synced with the source ERP/POS database.",
      "Integrated Firebase Cloud Messaging (FCM) multi-device push notifications, abandoned cart expiry alerts, back-in-stock request notifications, transactional SMTP emails, SMS alerts, AWS S3 media storage, and mobile app force-update version control.",
    ],
    architectureOverview:
      "Modular Node.js / Express 5 backend managed via PM2 with a 43-table Sequelize MySQL schema, dedicated source-to-online ERP sync service, multi-provider payment webhook handlers (PayHere, Mintpay, Koko), Firebase Admin FCM push pipeline, AWS S3 media utilities, and four independent node-cron background workers for ERP sync, discount expiry, cart reminders, and back-in-stock alerts.",
    mockupType: "microservice",
    modules: [
      {
        title: "Omnichannel Auth & Social Sign-In",
        category: "Identity & Security",
        features: [
          "JWT Bearer authentication with bcrypt password hashing, profile management, and account deactivation endpoints.",
          "Native Google Sign-In (google-auth-library) and Apple Sign-In (apple-signin-auth) flows for web, iOS, and Android clients.",
          "Public Email & Phone OTP registration, Email Verification, Email Change confirmation, and Password Reset workflows.",
          "Zod 4 schema validation, centralized error-handling middleware, and normalized JSON response envelopes.",
        ],
      },
      {
        title: "Multi-Gateway Payments, BNPL & COD",
        category: "Payments & Checkout",
        features: [
          "Full PayHere integration with server-to-server notify webhooks plus return and cancel callback handlers.",
          "Mintpay and Koko Buy-Now-Pay-Later (BNPL) checkout orchestration with asynchronous backend response verification.",
          "Cash on Delivery (COD) management with configurable value-based fee tiers (CodValueCharge) and courier weight shipping rules (CourierWeightCharge).",
          "Coupon validation & usage tracking (CouponUsage), Gift Receiver delivery details, and Customer Loyalty Points accrual.",
        ],
      },
      {
        title: "Catalog, Dynamic Pricing & Storefront CMS",
        category: "Commerce Catalog",
        features: [
          "Rich product catalog APIs spanning Departments, Categories, Subcategories, Authors, Publishers, Book Types, and Languages.",
          "Product enrichment pipeline dynamically attaching live StockMaster balances, multi-image galleries, ratings, and active discounts.",
          "CMS endpoints powering homepage Carousels, promotional Banners, Custom Navigation items, Curated Sections, and Featured Authors/Publishers.",
          "Customer product Reviews, Contact Us submissions, and Website Details configuration APIs.",
        ],
      },
      {
        title: "Cart, Wishlist, Pick & Collect & Orders",
        category: "Order Lifecycle",
        features: [
          "Persistent multi-device Shopping Cart and Wishlist management synchronized across web and mobile sessions.",
          "End-to-end Checkout, Pending Order recovery, Order history tracking, and saved Shipping Address book management.",
          "Pick & Collect in-store pickup workflow allowing customers to reserve items at designated branch locations.",
          "Back-in-Stock Request subscriptions allowing shoppers to register for automated restock alerts on out-of-stock SKUs.",
        ],
      },
      {
        title: "Dual-Database ERP Sync & Cron Automation",
        category: "Background Workers",
        features: [
          "Incremental source-to-online ERP synchronization engine (syncService & SyncState) bridging POS/ERP master data and stock balances.",
          "Automated Discount Expiry cron worker (discountJobs) toggling promotional pricing and recording ProductDiscountLog audit trails.",
          "Scheduled Stock Request worker (stockRequestJobs) detecting replenished SKUs and dispatching restock alerts.",
          "Automated Cart Expiry notifier (cartExpiryNotifier) and scheduled notification jobs powered by node-cron.",
        ],
      },
      {
        title: "Push Notifications, AWS S3 & Mobile Ops",
        category: "Mobile & Cloud",
        features: [
          "Firebase Cloud Messaging (FCM) via firebase-admin with multi-device token registry (DeviceToken) and delivery audit logs (NotificationLog).",
          "Multi-channel Transactional Email (Nodemailer SMTP) and SMS OTP/order notification services.",
          "Mobile App Version Control API (AppVersion) enforcing minimum supported builds and update prompts across iOS and Android.",
          "AWS S3 media asset management (@aws-sdk/client-s3), Swagger / OpenAPI 3 live docs (/api/docs), and PM2 production cluster configuration.",
        ],
      },
    ],
  },
];

// ============================================================================
// Category Filters
// ============================================================================
const CATEGORY_TABS = [
  { key: "all", label: "ALL PROJECTS" },
  { key: "ecommerce", label: "ECOMMERCE & CRM" },
  { key: "enterprise", label: "ENTERPRISE ERP" },
  { key: "analytics", label: "BI & ANALYTICS" },
] as const;

// ============================================================================
// Modern Simple Classic Project Visual Mockup Renderers
// ============================================================================
function getProjectDomain(item: ProjectItem): string {
  switch (item.id) {
    case "venpaa-crm-ecommerce":
    case "venpaa-erp":
      return "web.venpaa.lk";
    case "stockpilot-web-inventory":
      return "spilot.onimtaitsl.com";
    case "reporthub-crm-bi":
      return "spreports.onimtaitsl.com";
    case "venpa-online-api":
      return "api.venpaa.lk";
    default:
      return `${item.id}.cloud`;
  }
}

// ============================================================================
// Cyber-Glass Browser Mockup Window Frame (Pixel-Aligned & Crystal Clear)
// ============================================================================
function CyberBrowserWindow({
  item,
  children,
}: {
  item: ProjectItem;
  children: React.ReactNode;
}) {
  const domain = getProjectDomain(item);

  return (
    <div className="relative w-full h-full p-2 sm:p-2.5 flex items-center justify-center bg-[#01030a] overflow-hidden select-none">
      {/* Ambient Electric Sapphire Halo */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.18),transparent_70%)] opacity-70 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none blur-xl"
      />

      {/* The Razor-Sharp Modern Browser Window Frame */}
      <div className="relative w-full h-full max-h-[98%] flex flex-col rounded-xl overflow-hidden border border-sky-400/40 bg-white shadow-[0_12px_32px_rgba(0,0,0,0.85),0_0_20px_rgba(56,189,248,0.14)] group-hover:border-sky-400/70 group-hover:shadow-[0_16px_40px_rgba(0,0,0,0.95),0_0_28px_rgba(56,189,248,0.25)] transition-[border-color,box-shadow] duration-500">
        {/* Simple & Clean Browser Chrome Bar */}
        <div className="h-7 sm:h-8 px-3 bg-[#0a1527] border-b border-sky-500/25 flex items-center justify-between shrink-0">
          {/* macOS Jewel Buttons */}
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90 shadow-[0_0_5px_rgba(244,63,94,0.6)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90 shadow-[0_0_5px_rgba(245,158,11,0.6)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90 shadow-[0_0_5px_rgba(52,211,153,0.7)]" />
          </div>

          {/* Clean HTTPS SSL Address Bar */}
          <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#020612] border border-sky-500/30 text-[7.5px] sm:text-[8.5px] font-mono text-zinc-300">
            <Lock className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
            <span className="text-zinc-500 select-none">https://</span>
            <span className="text-sky-300 font-semibold">{domain}</span>
          </div>

          {/* Right Spacer for Balance */}
          <div className="w-7 sm:w-8" />
        </div>

        {/* Viewport Canvas: 100% crisp & razor sharp */}
        <div className="relative flex-1 w-full overflow-hidden bg-[#f8fafc]">
          {children}
        </div>
      </div>
    </div>
  );
}
// ============================================================================
// Interactive 3D Studio Preview Image Frame (Subtle Mouse Tilt + Specular Sheen)
// ============================================================================
function Interactive3DPreviewImage({ src, alt }: { src: string; alt: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full p-0.5 sm:p-1 overflow-hidden bg-transparent flex items-center justify-center select-none perspective-[1100px]"
    >
      {/* Interactive 3D Tilted Transparent PNG Artwork Layer */}
      <div
        style={{
          transform: hovered
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.03)`
            : "none",
          transition: hovered
            ? "transform 140ms ease-out"
            : "transform 650ms cubic-bezier(0.2, 0.8, 0.2, 1)",
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full"
      >
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 58vw, 860px"
          className="object-contain object-center"
          priority
        />
      </div>

      {/* Full-Bleed Soft Cursor Specular Sheen (never clips to an inner box) */}
      <div
        aria-hidden="true"
        style={{
          opacity: hovered ? 0.12 : 0,
          background: `radial-gradient(circle 240px at ${tilt.gx}% ${tilt.gy}%, rgba(186, 230, 253, 0.5), transparent 72%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 mix-blend-screen"
      />
    </div>
  );
}

// ============================================================================
// Modern Aurora Glass Backdrop (animated mesh glow + screenshot color bleed + grain)
// ============================================================================
function GalleryAuroraBackdrop({
  src,
  sizes,
  intensity,
}: {
  src: string;
  sizes: string;
  intensity: "stage" | "lightbox";
}) {
  const strong = intensity === "stage";
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none bg-[#020614]"
    >
      {/* Screenshot color bleed (heavily blurred so palette matches the active slide) */}
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        className={`object-cover object-center scale-150 blur-[70px] saturate-200 ${
          strong ? "opacity-70 brightness-95" : "opacity-45 brightness-75"
        }`}
      />

      {/* Drifting aurora orbs */}
      <div
        className="aurora-anim absolute -top-1/3 -left-1/4 w-3/5 h-4/5 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.55),transparent_68%)] blur-3xl mix-blend-screen"
        style={{ animation: "auroraDriftA 14s ease-in-out infinite" }}
      />
      <div
        className="aurora-anim absolute -bottom-1/3 -right-1/4 w-3/5 h-4/5 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.5),transparent_68%)] blur-3xl mix-blend-screen"
        style={{ animation: "auroraDriftB 17s ease-in-out infinite" }}
      />
      <div
        className="aurora-anim absolute top-1/4 left-1/3 w-2/5 h-3/5 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.32),transparent_70%)] blur-3xl mix-blend-screen"
        style={{ animation: "auroraDriftA 20s ease-in-out infinite reverse" }}
      />

      {/* Fine perspective grid fading toward the top */}
      <div className="absolute inset-0 opacity-[0.35] bg-[linear-gradient(rgba(186,230,253,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(186,230,253,0.14)_1px,transparent_1px)] bg-size-[34px_34px] mask-[radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />

      {/* Slow glass light sweep */}
      <div className="absolute inset-y-0 left-0 w-1/3 overflow-hidden">
        <div
          className="aurora-anim absolute inset-y-0 w-full bg-linear-to-r from-transparent via-white/10 to-transparent"
          style={{ animation: "auroraSweep 9s ease-in-out infinite" }}
        />
      </div>

      {/* Film grain for depth */}
      <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22140%22 height=%22140%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')]" />

      {/* Deep vignette + luminous top/bottom hairlines */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(1,3,10,0.82)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-sky-300/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-indigo-300/50 to-transparent" />
    </div>
  );
}

// ============================================================================
// Modern Simple Classic Project Visual Mockup Renderers
// ============================================================================
function ProjectMockupVisual({
  type,
  item,
}: {
  type: ProjectItem["mockupType"];
  item: ProjectItem;
}) {
  const gradientId = useId();

  // If project has custom 3D studio preview image, render it directly with 3D hover polish
  if (item.previewImage) {
    return (
      <Interactive3DPreviewImage src={item.previewImage} alt={item.title} />
    );
  }

  const renderInnerContent = () => {
    // If project has gallery screenshots:
    const imageSrc =
      item.gallery && item.gallery.length > 0 ? item.gallery[0].src : null;

    if (imageSrc) {
      return (
        <div className="relative w-full h-full bg-[#f8fafc]">
          <Image
            src={imageSrc}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 850px"
            className="object-contain object-center"
            style={{ imageRendering: "-webkit-optimize-contrast" }}
            priority
          />
        </div>
      );
    }

    switch (type) {
      case "ecommerce":
        return (
          <div className="relative w-full h-full p-3 flex flex-col justify-between bg-linear-to-b from-[#051124] to-[#020712] overflow-hidden select-none">
            {/* Top Bar with Microservices Indicator */}
            <div className="flex items-center justify-between text-[8px] font-mono border-b border-sky-500/20 pb-2">
              <span className="flex items-center gap-1.5 text-sky-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                PAYHERE LIVE · DUAL MICROSERVICES
              </span>
              <span className="text-zinc-500">25+ MODULES ACTIVE</span>
            </div>

            {/* Metric Cards Row */}
            <div className="grid grid-cols-3 gap-2 my-1.5">
              <div className="bg-[#030919]/90 border border-sky-500/25 rounded p-1.5">
                <p className="text-[7.5px] font-mono text-zinc-400">
                  SALES VELOCITY
                </p>
                <p className="text-xs font-bold text-sky-300 font-cinzel">
                  +30% SPD
                </p>
              </div>
              <div className="bg-[#030919]/90 border border-sky-500/25 rounded p-1.5">
                <p className="text-[7.5px] font-mono text-zinc-400">
                  INVENTORY
                </p>
                <p className="text-xs font-bold text-emerald-400 font-cinzel">
                  SYNCED
                </p>
              </div>
              <div className="bg-[#030919]/90 border border-sky-500/25 rounded p-1.5">
                <p className="text-[7.5px] font-mono text-zinc-400">GATEWAY</p>
                <p className="text-xs font-bold text-sky-400 font-cinzel">
                  256-BIT
                </p>
              </div>
            </div>

            {/* Mini Real-Time Sparkline Wave */}
            <div className="relative h-12 w-full bg-[#02050f]/80 rounded border border-sky-500/15 overflow-hidden flex items-end px-2 pt-1">
              <svg
                className="w-full h-full"
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id={`${gradientId}-ecom`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,32 Q15,10 30,22 T60,8 T85,18 T100,5 L100,40 L0,40 Z"
                  fill={`url(#${gradientId}-ecom)`}
                />
                <path
                  d="M0,32 Q15,10 30,22 T60,8 T85,18 T100,5"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.8"
                />
              </svg>
              <div className="absolute top-1 left-2 text-[7px] font-mono text-sky-400/80">
                REAL-TIME TRANSACTION THROUGHPUT
              </div>
            </div>
          </div>
        );

      case "distribution":
        return (
          <div className="relative w-full h-full p-3.5 sm:p-4 flex flex-col justify-between bg-[#f8fafc] text-slate-800 overflow-hidden select-none">
            {/* Clean Light-Theme StockPilot Header */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-2 shrink-0">
              <div>
                <h4 className="text-xs sm:text-sm font-black text-slate-900 font-montserrat tracking-tight">
                  StockPilot <span className="text-blue-600">ERP</span>
                </h4>
                <p className="text-[8px] sm:text-[9px] text-slate-500 font-semibold">
                  Multi-Warehouse Inventory &amp; Supply Chain
                </p>
              </div>
              <span className="text-[8px] sm:text-[9px] font-mono font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
                AI COPILOT
              </span>
            </div>

            {/* Supply Chain Pipeline Flow */}
            <div className="bg-white border border-slate-200 rounded-xl p-2.5 my-1.5 shadow-xs">
              <p className="text-[7.5px] sm:text-[8px] font-mono font-bold text-slate-500 uppercase tracking-wider mb-2">
                END-TO-END INVENTORY PIPELINE
              </p>
              <div className="flex items-center justify-between gap-1 text-[8px] sm:text-[9px] font-mono font-bold">
                <span className="px-2 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                  PO
                </span>
                <span className="text-slate-400">→</span>
                <span className="px-2 py-1 rounded-md bg-sky-50 text-sky-700 border border-sky-200">
                  QC
                </span>
                <span className="text-slate-400">→</span>
                <span className="px-2 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                  GRN
                </span>
                <span className="text-slate-400">→</span>
                <span className="px-2 py-1 rounded-md bg-amber-50 text-amber-700 border border-amber-200">
                  TGN / AGN
                </span>
              </div>
            </div>

            {/* Key Capabilities Grid */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white border border-slate-200 rounded-lg p-2 shadow-xs">
                <p className="text-[7px] font-mono font-bold text-slate-500 uppercase">
                  WORKFLOWS
                </p>
                <p className="text-xs sm:text-sm font-black text-slate-900 font-montserrat mt-0.5">
                  22+
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-2 shadow-xs">
                <p className="text-[7px] font-mono font-bold text-slate-500 uppercase">
                  PRINT DOCS
                </p>
                <p className="text-xs sm:text-sm font-black text-blue-700 font-montserrat mt-0.5">
                  24+
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-2 shadow-xs">
                <p className="text-[7px] font-mono font-bold text-slate-500 uppercase">
                  API LAYER
                </p>
                <p className="text-xs sm:text-sm font-black text-slate-900 font-montserrat mt-0.5">
                  70+
                </p>
              </div>
            </div>
          </div>
        );

      case "hotel":
        return (
          <div className="relative w-full h-full p-3 flex flex-col justify-between bg-linear-to-b from-[#051126] to-[#010613] overflow-hidden select-none">
            <div className="flex items-center justify-between text-[8px] font-mono border-b border-sky-500/20 pb-2">
              <span className="flex items-center gap-1.5 text-sky-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                HOTEL PMS · ROOM CALENDAR MATRIX
              </span>
              <span className="text-zinc-500">0% CONFLICT SLA</span>
            </div>

            {/* Calendar Room Grid */}
            <div className="grid grid-cols-6 gap-1 my-1.5 bg-[#02050f] p-1.5 rounded border border-sky-500/20">
              {["R101", "R102", "R103", "R201", "R202", "VILLA 1"].map(
                (room, idx) => (
                  <div
                    key={room}
                    className={`flex flex-col items-center justify-center py-1.5 rounded text-[7px] font-mono border ${
                      idx === 1 || idx === 4
                        ? "bg-sky-950/80 border-sky-400 text-sky-200 shadow-[0_0_6px_rgba(56,189,248,0.3)]"
                        : "bg-[#030815] border-zinc-800 text-zinc-400"
                    }`}
                  >
                    <span>{room}</span>
                    <span
                      className={
                        idx === 1 || idx === 4
                          ? "text-emerald-400"
                          : "text-sky-400"
                      }
                    >
                      {idx === 1 || idx === 4 ? "BOOKED" : "OPEN"}
                    </span>
                  </div>
                ),
              )}
            </div>

            <div className="flex items-center justify-between text-[7.5px] font-mono text-zinc-400 bg-[#030919] px-2 py-1 rounded border border-sky-500/15">
              <span>AVAILABILITY ENGINE: ACTIVE</span>
              <span className="text-sky-300">API LATENCY: &lt;120MS</span>
            </div>
          </div>
        );

      case "school":
        return (
          <div className="relative w-full h-full p-3 flex flex-col justify-between bg-linear-to-b from-[#041021] to-[#01050e] overflow-hidden select-none">
            <div className="flex items-center justify-between text-[8px] font-mono border-b border-sky-500/20 pb-2">
              <span className="flex items-center gap-1.5 text-sky-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
                SMART SCHOOL · ACADEMIC ANALYTICS
              </span>
              <span className="text-zinc-500">99.9% INTEGRITY</span>
            </div>

            {/* Academic Percentile Bar Chart */}
            <div className="flex items-end justify-between gap-1.5 h-12 bg-[#02050e] p-2 rounded border border-sky-500/20 my-1">
              {[45, 78, 62, 92, 85, 74, 96].map((height, i) => (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-0.5"
                >
                  <div
                    style={{ height: `${height * 0.35}px` }}
                    className={`w-full rounded-t ${
                      i === 3 || i === 6
                        ? "bg-sky-400 shadow-[0_0_8px_#38bdf8]"
                        : "bg-sky-800/80"
                    }`}
                  />
                  <span className="text-[6.5px] font-mono text-zinc-500">
                    M{i + 1}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[7.5px] font-mono text-zinc-400 bg-[#030919] px-2 py-1 rounded border border-sky-500/15">
              <span>ATTENDANCE RADAR: 98.4%</span>
              <span className="text-emerald-400">APPROVALS: OK</span>
            </div>
          </div>
        );

      case "analytics":
        return (
          <div className="relative w-full h-full p-3.5 sm:p-4 flex flex-col justify-between bg-[#f8fafc] text-slate-800 overflow-hidden select-none">
            {/* Clean Light-Theme ReportHub Header */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-2 shrink-0">
              <div>
                <h4 className="text-xs sm:text-sm font-black text-slate-900 font-montserrat tracking-tight">
                  ReportHub <span className="text-blue-600">BI</span>
                </h4>
                <p className="text-[8px] sm:text-[9px] text-slate-500 font-semibold">
                  MyRewards CRM Analytics &amp; Dynamic Reporting
                </p>
              </div>
              <span className="text-[8px] sm:text-[9px] font-mono font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
                AI REPORTS
              </span>
            </div>

            {/* Dynamic Bar Visualization */}
            <div className="bg-white border border-slate-200 rounded-xl p-2.5 my-1.5 shadow-xs flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[7.5px] sm:text-[8px] font-mono font-bold text-slate-500 uppercase">
                <span>DYNAMIC SQL &amp; POS ANALYTICS</span>
                <span className="text-blue-600">RECHARTS 3</span>
              </div>
              <div className="flex items-end justify-between gap-1.5 h-14 pt-2">
                {[42, 68, 56, 84, 76, 94, 88].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 flex flex-col items-center justify-end h-full"
                  >
                    <div
                      style={{ height: `${height}%` }}
                      className={`w-full rounded-t-sm ${
                        i >= 5 ? "bg-blue-600" : "bg-sky-400/80"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Capabilities Footer */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white border border-slate-200 rounded-lg p-1.5 text-center shadow-xs">
                <p className="text-[7px] font-mono font-bold text-slate-500 uppercase">
                  QUERY
                </p>
                <p className="text-[10px] sm:text-xs font-black text-slate-900 font-montserrat">
                  SQL Builder
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-1.5 text-center shadow-xs">
                <p className="text-[7px] font-mono font-bold text-slate-500 uppercase">
                  EXPORT
                </p>
                <p className="text-[10px] sm:text-xs font-black text-blue-700 font-montserrat">
                  Excel &amp; Print
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-1.5 text-center shadow-xs">
                <p className="text-[7px] font-mono font-bold text-slate-500 uppercase">
                  SECURITY
                </p>
                <p className="text-[10px] sm:text-xs font-black text-slate-900 font-montserrat">
                  Spatie RBAC
                </p>
              </div>
            </div>
          </div>
        );

      case "pms":
      case "microservice":
      case "security":
      default:
        return (
          <div className="relative w-full h-full p-3 flex flex-col justify-between bg-linear-to-b from-[#051124] to-[#020712] overflow-hidden select-none">
            <div className="flex items-center justify-between text-[8px] font-mono border-b border-sky-500/20 pb-2">
              <span className="flex items-center gap-1.5 text-sky-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
                {item.category}
              </span>
              <span className="text-zinc-500">RESTful MICROSERVICES</span>
            </div>

            {/* Central Architecture Telemetry HUD */}
            <div className="grid grid-cols-2 gap-2 my-1.5">
              <div className="bg-[#02050f] border border-sky-500/20 rounded p-1.5 flex flex-col justify-center">
                <span className="text-[7.5px] font-mono text-zinc-400">
                  ARCHITECTURE
                </span>
                <span className="text-[11px] font-bold text-sky-300 font-cinzel">
                  REST & JWT
                </span>
              </div>
              <div className="bg-[#02050f] border border-sky-500/20 rounded p-1.5 flex flex-col justify-center">
                <span className="text-[7.5px] font-mono text-zinc-400">
                  DATA RELIABILITY
                </span>
                <span className="text-[11px] font-bold text-emerald-400 font-cinzel">
                  99.9% PROD
                </span>
              </div>
            </div>

            {/* Tech Pills Footer */}
            <div className="flex items-center gap-1 overflow-x-hidden text-[7px] font-mono text-sky-300/80">
              {item.techStack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="bg-sky-950/70 border border-sky-500/30 px-1 py-0.5 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <CyberBrowserWindow item={item}>{renderInnerContent()}</CyberBrowserWindow>
  );
}

// ============================================================================
// Projects Section Component
// ============================================================================
export function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isAutoOrbit, setIsAutoOrbit] = useState<boolean>(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [modalGalleryIndex, setModalGalleryIndex] = useState<number>(0);
  const [isFullscreenLightbox, setIsFullscreenLightbox] =
    useState<boolean>(false);
  const [isLightboxZoomed, setIsLightboxZoomed] = useState<boolean>(false);
  const [lightboxTouchStartX, setLightboxTouchStartX] = useState<number | null>(
    null,
  );

  const handleLightboxTouchStart = (e: React.TouchEvent) => {
    setLightboxTouchStartX(e.touches[0].clientX);
  };

  const handleLightboxTouchEnd = (e: React.TouchEvent) => {
    if (lightboxTouchStartX === null || !selectedProject?.gallery) return;
    const diffX = e.changedTouches[0].clientX - lightboxTouchStartX;
    if (diffX > 45) {
      setModalGalleryIndex((prev) =>
        prev > 0 ? prev - 1 : selectedProject.gallery!.length - 1,
      );
    } else if (diffX < -45) {
      setModalGalleryIndex((prev) =>
        prev < selectedProject.gallery!.length - 1 ? prev + 1 : 0,
      );
    }
    setLightboxTouchStartX(null);
  };

  // Responsive mobile screen tracking for 3D carousel spacing
  const [isMobileScreen, setIsMobileScreen] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileScreen(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Section refs for scroll animation transition between Experience and Projects
  const sectionRef = useRef<HTMLElement | null>(null);
  const horizonSeamRef = useRef<HTMLDivElement | null>(null);
  const horizonGlowRef = useRef<HTMLDivElement | null>(null);
  const bgArenaRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const mobileTabsRef = useRef<HTMLDivElement | null>(null);
  const carouselStageRef = useRef<HTMLDivElement | null>(null);
  const bottomBarRef = useRef<HTMLDivElement | null>(null);

  // 60fps lerped scroll transition from Experience into Projects
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;
    let target = 0;
    let current = 0;

    const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const easeOutQuad = (t: number) => 1 - (1 - t) * (1 - t);

    const applyVisuals = (p: number) => {
      const isMobile = window.innerWidth < 640;
      const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;

      // 1. Dynamic Horizon Laser Seam expansion on section boundary
      const seamP = easeOutQuad(clamp01(p * 1.35));
      if (horizonSeamRef.current) {
        horizonSeamRef.current.style.transform = `scaleX(${(0.15 + seamP * 0.85).toFixed(3)})`;
        horizonSeamRef.current.style.opacity = (0.25 + seamP * 0.75).toFixed(3);
      }
      if (horizonGlowRef.current) {
        horizonGlowRef.current.style.opacity = (seamP * 0.95).toFixed(3);
        horizonGlowRef.current.style.transform = `translate(-50%, -50%) scale(${(0.5 + seamP * 0.5).toFixed(3)})`;
      }

      // 2. Cyber Arena Background Parallax & Cinematic Depth Pull
      const bgP = easeOutQuad(clamp01(p * 1.25));
      if (bgArenaRef.current) {
        const bgScale = (1.05 - bgP * 0.05).toFixed(4);
        const bgY = ((1 - bgP) * (isMobile ? 12 : 24)).toFixed(1);
        bgArenaRef.current.style.transform = `scale(${bgScale}) translate3d(0, ${bgY}px, 0)`;
        bgArenaRef.current.style.opacity = (0.4 + bgP * 0.5).toFixed(3);
      }

      // 3. Top Executive Header Bar (Title, Category Tabs, Navigation)
      const headP = easeOutCubic(clamp01((p - 0.06) / 0.65));
      if (headerRef.current) {
        const headY = ((1 - headP) * (isMobile ? -14 : -24)).toFixed(1);
        headerRef.current.style.opacity = headP.toFixed(3);
        headerRef.current.style.transform = `translate3d(0, ${headY}px, 0)`;
      }

      // 4. Mobile Category Tabs Row (< lg)
      if (mobileTabsRef.current) {
        mobileTabsRef.current.style.opacity = headP.toFixed(3);
        mobileTabsRef.current.style.transform = `translate3d(0, ${((1 - headP) * -10).toFixed(1)}px, 0)`;
      }

      // 5. 3D Amphitheater Carousel Stage with Floating Project Cards
      const stageP = easeOutCubic(clamp01((p - 0.14) / 0.72));
      if (carouselStageRef.current) {
        carouselStageRef.current.style.opacity = stageP.toFixed(3);
        if (stageP >= 0.999) {
          carouselStageRef.current.style.transform = "none";
        } else {
          const stageY = ((1 - stageP) * (isMobile ? 24 : 45)).toFixed(1);
          const stageScale = (0.95 + stageP * 0.05).toFixed(3);
          carouselStageRef.current.style.transform = `translate3d(0, ${stageY}px, 0) scale(${stageScale})`;
        }
      }

      // 6. Bottom Navigation Controls & Pagination Dots
      const bottomP = easeOutCubic(clamp01((p - 0.3) / 0.62));
      if (bottomBarRef.current) {
        const bottomY = ((1 - bottomP) * 16).toFixed(1);
        bottomBarRef.current.style.opacity = bottomP.toFixed(3);
        bottomBarRef.current.style.transform = `translate3d(0, ${bottomY}px, 0)`;
      }
    };

    const computeTarget = () => {
      const rect = section.getBoundingClientRect();
      const vh = Math.max(window.innerHeight, 1);
      const isMobile = window.innerWidth < 640;
      const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;

      if (isMobile) {
        const startY = vh * 0.96;
        const endY = vh * 0.15;
        target = clamp01((startY - rect.top) / (startY - endY));
      } else if (isTablet) {
        const startY = vh * 0.98;
        const endY = vh * 0.2;
        target = clamp01((startY - rect.top) / (startY - endY));
      } else {
        target = clamp01((vh - rect.top) / (vh * 0.85));
      }
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.001) {
        current = target;
        applyVisuals(current);
        rafId = 0;
        return;
      }
      current += diff * 0.09;
      applyVisuals(current);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      computeTarget();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    computeTarget();
    current = target;
    applyVisuals(current);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Touch and drag tracking
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.categoryKey === activeCategory);
  }, [activeCategory]);

  // Safe active index boundary clamp
  const safeIndex = useMemo(() => {
    if (filteredProjects.length === 0) return 0;
    return Math.min(Math.max(activeIndex, 0), filteredProjects.length - 1);
  }, [activeIndex, filteredProjects.length]);

  const activeProject = filteredProjects[safeIndex] || filteredProjects[0];

  // Navigation handlers
  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev > 0 ? prev - 1 : filteredProjects.length - 1,
    );
  }, [filteredProjects.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev < filteredProjects.length - 1 ? prev + 1 : 0,
    );
  }, [filteredProjects.length]);

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartX;
    if (diffX > 45) {
      handlePrev();
    } else if (diffX < -45) {
      handleNext();
    }
    setTouchStartX(null);
  };

  // Auto orbit ticker
  useEffect(() => {
    if (!isAutoOrbit || isHovered || selectedProject !== null) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) =>
        prev < filteredProjects.length - 1 ? prev + 1 : 0,
      );
    }, 4500);

    return () => clearInterval(interval);
  }, [isAutoOrbit, isHovered, selectedProject, filteredProjects.length]);

  // Keyboard navigation & ESC handler (supports modal & fullscreen lightbox)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isFullscreenLightbox) {
          setIsFullscreenLightbox(false);
          setIsLightboxZoomed(false);
        } else {
          setSelectedProject(null);
        }
      } else if (isFullscreenLightbox) {
        if (e.key === "ArrowLeft") {
          setModalGalleryIndex((prev) =>
            selectedProject?.gallery
              ? prev > 0
                ? prev - 1
                : selectedProject.gallery.length - 1
              : 0,
          );
        } else if (e.key === "ArrowRight") {
          setModalGalleryIndex((prev) =>
            selectedProject?.gallery
              ? prev < selectedProject.gallery.length - 1
                ? prev + 1
                : 0
              : 0,
          );
        }
      } else if (!selectedProject) {
        if (e.key === "ArrowLeft") handlePrev();
        if (e.key === "ArrowRight") handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreenLightbox, selectedProject, handlePrev, handleNext]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full overflow-hidden bg-[#010206] text-white pt-2 sm:pt-3 lg:pt-3.5 pb-4 sm:pb-5 px-3 sm:px-6 md:px-10 lg:px-12 select-none flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ==================================================================== */}
      {/* 1. Cinematic Realistic Cyber Arena Background (public/project_bg.png) */}
      {/* ==================================================================== */}
      <div
        ref={bgArenaRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden will-change-transform"
      >
        <Image
          src="/project_bg.png"
          alt="Cyber amphitheater arena background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85 brightness-95 contrast-105"
        />

        {/* Top Horizon Fade - Seamlessly melts into previous section */}
        <div className="absolute inset-x-0 top-0 h-16 sm:h-24 bg-linear-to-b from-[#010206] via-[#010206]/80 to-transparent" />

        {/* Bottom Horizon Fade - Dissolves smoothly into pure #010206 */}
        <div className="absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-linear-to-t from-[#010206] via-[#010206]/85 to-transparent" />

        {/* Soft Center Vignette for Enhanced Card Readability */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(1,2,6,0.5)_75%,#010206_100%)]" />
      </div>

      {/* Dynamic Laser Horizon Seam & Ambient Glow on Section Boundary */}
      <div
        ref={horizonSeamRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-0.5 bg-linear-to-r from-transparent via-sky-400 to-transparent shadow-[0_0_24px_rgba(56,189,248,0.85),0_0_48px_rgba(14,165,233,0.5)] origin-center will-change-transform z-30"
      />
      <div
        ref={horizonGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-160 h-10 sm:h-16 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.35)_0%,rgba(14,165,233,0.12)_45%,transparent_75%)] blur-md origin-center will-change-transform z-30"
      />

      {/* ==================================================================== */}
      {/* 2. Top Executive HUD Bar: Left Editorial Motto, Center Tabs & Right Controls */}
      {/* ==================================================================== */}
      <div
        ref={headerRef}
        className="relative z-30 w-full max-w-7xl xl:max-w-screen-2xl 2xl:max-w-[1760px] mx-auto flex items-start justify-between gap-3 sm:gap-4 mb-2 sm:mb-3 will-change-transform"
      >
        {/* Top-Left Stacked Typography (Matching Reference Image 1) */}
        <div className="flex flex-col text-left items-start shrink-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8] animate-pulse" />
            <h2 className="font-cinzel text-xl sm:text-2xl md:text-3xl font-extrabold tracking-[0.24em] text-white uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
              PROJECTS
            </h2>
          </div>

          {/* Editorial Hairline Divider */}
          <div className="w-12 h-px bg-linear-to-r from-sky-400/70 to-transparent my-0.5" />

          {/* 4 Stacked Motto Words */}
          <div className="flex flex-col gap-0.5 font-cinzel text-[9px] sm:text-[10px] tracking-[0.26em] text-zinc-400 uppercase leading-relaxed">
            <span>IDEAS</span>
            <span>INTERFACES</span>
            <span>EXPERIENCES</span>
            <span className="font-bold text-sky-400 drop-shadow-[0_0_12px_rgba(56,189,248,0.85)]">
              REAL IMPACT
            </span>
          </div>
        </div>

        {/* Center Category Filter Selector Pills (Aligned inline in row with navigation controls on desktop, nudged slightly up) */}
        <div className="hidden lg:flex flex-1 items-center justify-center gap-1.5 xl:gap-2 flex-wrap self-end -translate-y-1 sm:-translate-y-1.5 px-2">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveCategory(tab.key);
                  setActiveIndex(0);
                }}
                className={`px-3 py-1 sm:px-3.5 sm:py-1 rounded-full text-[8.5px] sm:text-[9.5px] font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "border border-sky-400 bg-sky-950/80 text-sky-200 shadow-[0_0_14px_rgba(56,189,248,0.45)] scale-105"
                    : "border border-zinc-800/80 bg-[#030713]/60 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Top-Right Stacked Guidance & Navigation (Matching Reference Image 1) */}
        <div className="flex flex-col items-end text-right shrink-0">
          <div className="hidden sm:flex flex-col gap-0.5 font-cinzel text-[9px] sm:text-[10px] tracking-[0.26em] text-zinc-400 uppercase leading-relaxed mb-0.5 sm:mb-1">
            <span>SCROLL</span>
            <span>EXPLORE</span>
            <span className="text-zinc-200">INTERACT</span>
          </div>

          {/* Subtle Hairline */}
          <div className="hidden sm:block w-10 h-px bg-linear-to-l from-sky-400/60 to-transparent mb-1.5" />

          {/* Interactive Prev / Next / Auto-Orbit HUD Controls */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="p-1 sm:p-2 rounded-sm border border-blue-900/70 bg-[#050b18]/85 text-zinc-300 hover:text-sky-300 hover:border-sky-400/80 active:scale-95 transition shadow-[0_0_12px_rgba(0,0,0,0.8)] cursor-pointer"
            >
              <ChevronLeft className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
            </button>

            {/* Project Index Counter */}
            <div className="font-cinzel text-xs sm:text-sm font-bold tracking-[0.2em] text-sky-300 px-1 sm:px-1.5 min-w-14 sm:min-w-16 text-center">
              {String(safeIndex + 1).padStart(2, "0")} /{" "}
              {String(filteredProjects.length).padStart(2, "0")}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="p-1 sm:p-2 rounded-sm border border-blue-900/70 bg-[#050b18]/85 text-zinc-300 hover:text-sky-300 hover:border-sky-400/80 active:scale-95 transition shadow-[0_0_12px_rgba(0,0,0,0.8)] cursor-pointer"
            >
              <ChevronRight className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
            </button>

            {/* Orbit / Autoplay Toggle */}
            <button
              type="button"
              onClick={() => setIsAutoOrbit((prev) => !prev)}
              title={isAutoOrbit ? "Pause auto-orbit" : "Resume auto-orbit"}
              className={`p-1 sm:p-2 rounded-sm border transition-all cursor-pointer ${
                isAutoOrbit
                  ? "border-sky-400 bg-sky-950/80 text-sky-300 shadow-[0_0_14px_rgba(56,189,248,0.4)]"
                  : "border-zinc-800 bg-[#050b18]/80 text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {isAutoOrbit ? (
                <Pause className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
              ) : (
                <Play className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Selector Pills for Mobile / Tablet (< lg) */}
      <div
        ref={mobileTabsRef}
        className="lg:hidden relative z-30 w-full max-w-7xl mx-auto flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto no-scrollbar py-1 px-1 -mt-0.5 mb-2 will-change-transform"
      >
        {CATEGORY_TABS.map((tab) => {
          const isActive = activeCategory === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveCategory(tab.key);
                setActiveIndex(0);
              }}
              className={`px-3 py-1 rounded-full text-[8.5px] font-mono tracking-widest uppercase transition-all duration-300 shrink-0 cursor-pointer ${
                isActive
                  ? "border border-sky-400 bg-sky-950/80 text-sky-200 shadow-[0_0_14px_rgba(56,189,248,0.45)] scale-105"
                  : "border border-zinc-800/80 bg-[#030713]/60 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ==================================================================== */}
      {/* 5. Central 3D Amphitheater Arena with Floating Project Cards          */}
      {/* ==================================================================== */}
      <div
        ref={carouselStageRef}
        className="relative z-20 w-full max-w-7xl xl:max-w-screen-2xl 2xl:max-w-[1760px] mx-auto flex flex-col items-center justify-center my-0 py-0"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* ================================================================ */}
        {/* 3D Curved Cylindrical Carousel of Floating Cards                 */}
        {/* ================================================================ */}
        <div
          className="relative w-full h-126 sm:h-92 md:h-98 lg:h-106 xl:h-112 flex items-center justify-center"
          style={{ perspective: "1500px" }}
        >
          {filteredProjects.map((project, idx) => {
            const total = filteredProjects.length;
            // Circular offset around activeIndex
            let diff = idx - safeIndex;
            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;

            const isCenter = diff === 0;
            const isImmediate = Math.abs(diff) === 1;
            const isVisible = Math.abs(diff) <= 2;

            if (!isVisible) return null;

            // Responsive 3D Cylindrical Geometry (Center card stays at Z=0 / scale=1 for razor-sharp native text)
            const rotateY = diff * -18;
            const stepX = isMobileScreen ? 235 : 360;
            const translateX = diff * stepX;
            const translateZ = isCenter
              ? 0
              : -Math.abs(diff) * (isMobileScreen ? 90 : 140);
            const scale = isCenter
              ? 1
              : isImmediate
                ? isMobileScreen
                  ? 0.85
                  : 0.88
                : 0.74;
            const opacity = isCenter ? 1 : isImmediate ? 0.72 : 0.38;
            const zIndex = 30 - Math.abs(diff) * 10;

            return (
              <div
                key={project.id}
                onClick={() => setActiveIndex(idx)}
                style={{
                  transform: isCenter
                    ? "none"
                    : `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  transition:
                    "transform 600ms cubic-bezier(0.25, 1, 0.5, 1), opacity 600ms cubic-bezier(0.25, 1, 0.5, 1), border-color 500ms, box-shadow 500ms",
                }}
                className={`group absolute w-[94vw] max-w-88 sm:max-w-140 md:max-w-162 lg:max-w-184 xl:max-w-200 h-124 sm:h-84 md:h-90 lg:h-96 xl:h-100 rounded-2xl border overflow-hidden cursor-pointer ${
                  isCenter
                    ? "bg-[#020614] border-sky-400/80 shadow-[0_0_35px_rgba(56,189,248,0.22),0_25px_60px_rgba(0,0,0,0.95)]"
                    : "bg-[#02050f] border-sky-500/20 shadow-[0_15px_40px_rgba(0,0,0,0.85)] hover:border-sky-400/40 hover:opacity-90"
                }`}
              >
                {/* Luminous Top Seam Beam for Active Card */}
                {isCenter && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-0.5 bg-linear-to-r from-transparent via-sky-300 to-transparent shadow-[0_0_12px_#38bdf8] z-30"
                  />
                )}

                {/* Modern Classic Landscape 2-Column Split (Stacked on Mobile) */}
                <div className="flex flex-col-reverse sm:flex-row h-full w-full">
                  {/* Left Column: Crisp Editorial Typography & Details */}
                  <div className="w-full sm:w-[45%] lg:w-[44%] p-4 sm:p-5 lg:p-6 flex flex-col justify-between shrink-0 bg-transparent relative z-20 flex-1 sm:border-r sm:border-sky-500/15">
                    {/* Top: Project Number & Category */}
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-xs sm:text-sm font-bold text-sky-400 tracking-wider shrink-0">
                        {project.number}
                      </span>
                      <span className="text-zinc-600 shrink-0">/</span>
                      <span className="font-mono text-[10px] sm:text-[10.5px] font-semibold tracking-[0.12em] text-zinc-200 uppercase truncate">
                        {project.category}
                      </span>
                    </div>

                    {/* Middle: Crisp Serif Title, Scope, Summary & Tech Stack */}
                    <div className="my-auto py-1.5 sm:py-0">
                      <h3 className="font-cinzel text-lg sm:text-xl md:text-[22px] lg:text-2xl font-bold tracking-normal text-white leading-tight group-hover:text-sky-200 transition-colors">
                        {project.shortTitle || project.title}
                      </h3>
                      <p className="font-montserrat text-[11px] sm:text-xs text-sky-300 font-semibold tracking-wide mt-1.5 leading-snug">
                        {project.clientOrScope}
                      </p>
                      <p className="font-montserrat text-xs sm:text-[13px] text-zinc-200 leading-relaxed mt-2.5 sm:mt-3 line-clamp-3 sm:line-clamp-4 font-normal">
                        {project.summary}
                      </p>

                      {/* Crisp, Legible Tech Stack Badges */}
                      <div className="flex items-center gap-1.5 flex-wrap mt-3 sm:mt-3.5">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] sm:text-[11px] font-mono text-sky-100 bg-sky-950/90 border border-sky-400/45 px-2.5 py-0.5 rounded-md font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techStack.length > 4 && (
                          <span className="text-[10px] sm:text-[11px] font-mono text-zinc-300 font-medium pl-0.5">
                            +{project.techStack.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Bottom: Modern Classic, User-Friendly CTA Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                        setModalGalleryIndex(0);
                      }}
                      className="group/cta inline-flex items-center gap-2.5 self-start px-5 sm:px-5.5 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-montserrat font-bold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer shadow-[0_4px_20px_rgba(56,189,248,0.4)] hover:bg-sky-300 hover:shadow-[0_6px_28px_rgba(56,189,248,0.65)] hover:-translate-y-0.5 active:translate-y-0 mt-2.5 sm:mt-0"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5] transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 text-slate-950" />
                    </button>
                  </div>

                  {/* Right Column: Visual Preview Area */}
                  <div className="w-full sm:w-[55%] lg:w-[56%] h-54 sm:h-full relative overflow-hidden bg-transparent shrink-0">
                    <ProjectMockupVisual
                      type={project.mockupType}
                      item={project}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 6. Bottom Navigation Controls & Interactive Pagination Dots          */}
      {/* ==================================================================== */}
      <div
        ref={bottomBarRef}
        className="relative z-30 w-full max-w-7xl mx-auto flex items-center justify-between mt-2 sm:mt-3 pt-2.5 pb-1 border-t border-sky-500/15 will-change-transform gap-2"
      >
        <span className="hidden sm:inline font-mono text-[8.5px] sm:text-[9.5px] tracking-[0.24em] text-zinc-500 uppercase">
          PROJECT MATRIX · 3D ORBIT ARTIFACT
        </span>

        {/* Interactive Dots for all projects */}
        <div className="flex items-center gap-1.5 sm:gap-2 mx-auto sm:mx-0">
          {filteredProjects.map((p, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Jump to ${p.title}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  isActive
                    ? "w-5 sm:w-8 h-1.5 bg-sky-400 shadow-[0_0_10px_#38bdf8]"
                    : "w-1.5 sm:w-2 h-1.5 bg-zinc-700 hover:bg-sky-500/70"
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            setSelectedProject(activeProject);
            setModalGalleryIndex(0);
          }}
          className="inline-flex items-center gap-1 font-mono text-[8px] sm:text-[9.5px] tracking-[0.2em] text-sky-400 uppercase hover:text-white transition cursor-pointer shrink-0"
        >
          <span>INSPECT DETAILS</span>
          <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>

      {/* ==================================================================== */}
      {/* 7. Executive Project Deep-Dive Inspector Modal                       */}
      {/* ==================================================================== */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-300"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-4xl lg:max-w-5xl max-h-[92vh] bg-[#02050f]/98 border border-sky-400/80 rounded-2xl shadow-[0_0_60px_rgba(56,189,248,0.35)] overflow-hidden flex flex-col text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Header */}
            <div className="flex items-center justify-between px-5 sm:px-7 py-3.5 border-b border-sky-500/25 bg-[#010309]/95 shrink-0">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="font-mono text-sm font-bold text-sky-400">
                  {selectedProject.number}
                </span>
                <span className="text-zinc-600">/</span>
                <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.22em] text-sky-300 uppercase">
                  {selectedProject.category}
                </span>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project modal"
                className="p-1.5 rounded-sm border border-zinc-700 bg-zinc-900/80 text-zinc-300 hover:text-white hover:border-sky-400 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-left">
              {/* Title & Role */}
              <div>
                <h3 className="font-cinzel text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wide text-white leading-tight">
                  {selectedProject.title}
                </h3>
                <p className="font-mono text-xs text-sky-400 tracking-widest uppercase mt-1">
                  {selectedProject.role} · {selectedProject.clientOrScope}
                </p>
              </div>

              {/* Interactive Enterprise Gallery Showcase */}
              {selectedProject.gallery &&
                selectedProject.gallery.length > 0 && (
                  <div className="space-y-3 bg-[#01040e] border border-sky-500/30 rounded-xl p-3 sm:p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-mono text-[10px] sm:text-xs tracking-widest text-sky-400 uppercase flex items-center gap-2">
                        <AppWindow className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span>
                          ENTERPRISE SYSTEM SCREENSHOTS &amp; REAL WORKFLOWS
                        </span>
                      </h4>
                      <div className="flex items-center gap-2.5">
                        <div className="flex items-center gap-1 font-mono text-[10px] text-zinc-400">
                          <span className="text-sky-300 font-bold">
                            {String(modalGalleryIndex + 1).padStart(2, "0")}
                          </span>
                          <span>/</span>
                          <span>
                            {String(selectedProject.gallery.length).padStart(
                              2,
                              "0",
                            )}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsFullscreenLightbox(true)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-950/80 border border-sky-400/60 text-sky-200 text-[9.5px] sm:text-[10px] font-mono tracking-wider uppercase hover:bg-sky-400 hover:text-black transition-all cursor-pointer"
                        >
                          <Maximize2 className="w-3 h-3" />
                          <span className="hidden sm:inline">FULL SIZE</span>
                          <span className="sm:hidden">EXPAND</span>
                        </button>
                      </div>
                    </div>

                    {/* Primary Responsive Image Viewport — Modern Frosted Ambient Blur Stage + 100% Uncropped Foreground */}
                    <div
                      className="group/img relative w-full p-2 sm:p-3.5 rounded-xl overflow-hidden border border-sky-400/35 bg-[#020614] shadow-[0_0_40px_rgba(0,0,0,0.95)] cursor-zoom-in flex items-center justify-center"
                      onClick={() => setIsFullscreenLightbox(true)}
                    >
                      {/* Modern Aurora Glass Backdrop */}
                      <GalleryAuroraBackdrop
                        src={selectedProject.gallery[modalGalleryIndex].src}
                        sizes="(max-width: 1024px) 100vw, 960px"
                        intensity="stage"
                      />

                      {/* Crisp, Full Uncropped Foreground Screenshot with Floating Studio Frame */}
                      <Image
                        src={selectedProject.gallery[modalGalleryIndex].src}
                        alt={selectedProject.gallery[modalGalleryIndex].title}
                        width={1920}
                        height={910}
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 88vw, 960px"
                        className="relative z-10 w-auto max-w-full h-auto max-h-[46vh] sm:max-h-[55vh] md:max-h-[60vh] object-contain object-center block rounded-lg ring-1 ring-white/25 shadow-[0_18px_50px_rgba(0,0,0,0.85),0_0_24px_rgba(56,189,248,0.2)]"
                        priority
                      />

                      {/* Prev / Next Chevrons */}
                      {selectedProject.gallery.length > 1 && (
                        <div className="absolute inset-y-0 inset-x-2 sm:inset-x-3 flex items-center justify-between pointer-events-none z-20">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setModalGalleryIndex((prev) =>
                                prev > 0
                                  ? prev - 1
                                  : selectedProject.gallery!.length - 1,
                              );
                            }}
                            aria-label="Previous screenshot"
                            className="pointer-events-auto p-1.5 sm:p-2 rounded-full bg-[#02050f]/80 border border-sky-500/40 text-zinc-200 hover:text-white hover:bg-[#02050f] hover:border-sky-400 hover:scale-110 active:scale-95 transition-all shadow-[0_0_14px_rgba(0,0,0,0.85)] cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setModalGalleryIndex((prev) =>
                                prev < selectedProject.gallery!.length - 1
                                  ? prev + 1
                                  : 0,
                              );
                            }}
                            aria-label="Next screenshot"
                            className="pointer-events-auto p-1.5 sm:p-2 rounded-full bg-[#02050f]/80 border border-sky-500/40 text-zinc-200 hover:text-white hover:bg-[#02050f] hover:border-sky-400 hover:scale-110 active:scale-95 transition-all shadow-[0_0_14px_rgba(0,0,0,0.85)] cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Clean Caption Bar (Below Image so Zero Screenshot Area is Blocked) */}
                    <div className="px-1">
                      <h5 className="font-montserrat text-xs sm:text-sm font-bold text-white">
                        {selectedProject.gallery[modalGalleryIndex].title}
                      </h5>
                      <p className="font-montserrat text-[11px] sm:text-xs text-zinc-300 leading-relaxed mt-1">
                        {selectedProject.gallery[modalGalleryIndex].caption}
                      </p>
                    </div>

                    {/* Thumbnail Strip */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5 scrollbar-thin">
                      {selectedProject.gallery.map((thumb, tIdx) => {
                        const isCurrent = tIdx === modalGalleryIndex;
                        return (
                          <button
                            key={thumb.src}
                            type="button"
                            onClick={() => setModalGalleryIndex(tIdx)}
                            aria-label={`View ${thumb.title}`}
                            className={`relative shrink-0 w-24 sm:w-28 aspect-2/1 rounded-md overflow-hidden border bg-[#020614] transition-all cursor-pointer ${
                              isCurrent
                                ? "border-sky-400 ring-2 ring-sky-400/80 shadow-[0_0_14px_rgba(56,189,248,0.6)] scale-[1.03] opacity-100"
                                : "border-sky-500/25 opacity-60 hover:opacity-95 hover:border-sky-400/60"
                            }`}
                          >
                            <Image
                              src={thumb.src}
                              alt={thumb.title}
                              fill
                              sizes="120px"
                              className="object-contain object-center"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

              {/* Summary */}
              <p className="font-montserrat text-sm leading-relaxed text-zinc-300 bg-[#040a18]/70 p-4 rounded-xl border border-sky-500/20">
                {selectedProject.summary}
              </p>

              {/* Metrics Grid */}
              <div>
                <h4 className="font-mono text-xs tracking-widest text-zinc-400 uppercase mb-2.5">
                  ENTERPRISE METRICS & PERFORMANCE
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {selectedProject.metrics.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className="bg-[#030919] border border-sky-500/25 rounded-lg p-2.5 text-center"
                    >
                      <span className="font-cinzel text-lg sm:text-xl font-bold text-sky-300 block">
                        {m.value}
                      </span>
                      <span className="font-mono text-[8px] sm:text-[9px] text-zinc-400 uppercase mt-0.5 block">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subsystem Modules Breakdown (If configured) */}
              {selectedProject.modules &&
                selectedProject.modules.length > 0 && (
                  <div>
                    <h4 className="font-mono text-xs tracking-widest text-zinc-400 uppercase mb-3">
                      ENTERPRISE ARCHITECTURE &amp; SUBSYSTEM MODULES
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedProject.modules.map((mod, mIdx) => (
                        <div
                          key={mIdx}
                          className="bg-[#030919]/90 border border-sky-500/20 hover:border-sky-500/40 rounded-xl p-3.5 transition-colors"
                        >
                          <h5 className="font-cinzel text-xs sm:text-sm font-bold text-sky-200 mb-2">
                            {mod.title}
                          </h5>
                          <ul className="space-y-1.5">
                            {mod.features.map((feat, fIdx) => (
                              <li
                                key={fIdx}
                                className="flex items-start gap-1.5 text-[11px] text-zinc-300 leading-snug"
                              >
                                <span className="text-sky-400 font-bold shrink-0">
                                  ›
                                </span>
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {/* Engineering Highlights */}
              <div>
                <h4 className="font-mono text-xs tracking-widest text-zinc-400 uppercase mb-2">
                  KEY ENGINEERING ACHIEVEMENTS
                </h4>
                <ul className="space-y-2 border-t border-sky-500/20 pt-2.5">
                  {selectedProject.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-[13px] text-zinc-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architecture Overview */}
              <div>
                <h4 className="font-mono text-xs tracking-widest text-zinc-400 uppercase mb-2">
                  SYSTEM ARCHITECTURE OVERVIEW
                </h4>
                <p className="font-montserrat text-xs sm:text-[12.5px] leading-relaxed text-zinc-300 bg-[#030816] p-3 rounded-lg border border-sky-500/20">
                  {selectedProject.architectureOverview}
                </p>
              </div>

              {/* Full Technology Stack */}
              <div>
                <h4 className="font-mono text-xs tracking-widest text-zinc-400 uppercase mb-2">
                  TECHNOLOGIES & TOOLING
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-sm text-xs font-mono text-sky-300 bg-sky-950/60 border border-sky-400/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between px-5 sm:px-7 py-3.5 border-t border-sky-500/25 bg-[#010309]/95 shrink-0">
              <span className="font-mono text-[9px] text-zinc-500 uppercase">
                PRESS ESC OR CLICK OUTSIDE TO CLOSE
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 8. Fullscreen High-Resolution Image Lightbox & Zoom Viewer           */}
      {/* ==================================================================== */}
      {isFullscreenLightbox && selectedProject?.gallery && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-100 flex flex-col bg-black/95 backdrop-blur-2xl animate-in fade-in duration-300 select-none"
          onClick={() => {
            setIsFullscreenLightbox(false);
            setIsLightboxZoomed(false);
          }}
        >
          {/* Top Controls Bar */}
          <div
            className="flex items-center justify-between px-3 sm:px-6 py-2.5 sm:py-3 border-b border-sky-500/20 bg-[#02050f]/95 z-20 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 sm:gap-3 truncate pr-2">
              <span className="font-mono text-xs sm:text-sm font-bold text-sky-400 shrink-0">
                {String(modalGalleryIndex + 1).padStart(2, "0")} /{" "}
                {String(selectedProject.gallery.length).padStart(2, "0")}
              </span>
              <span className="text-zinc-600 hidden sm:inline">|</span>
              <span className="font-cinzel text-xs sm:text-sm font-bold text-white truncate">
                {selectedProject.gallery[modalGalleryIndex].title}
              </span>
            </div>

            {/* Lightbox Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Zoom Toggle Button */}
              <button
                type="button"
                onClick={() => setIsLightboxZoomed((prev) => !prev)}
                title={
                  isLightboxZoomed
                    ? "Zoom out (Fit screen)"
                    : "Zoom in (Full size)"
                }
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-sky-500/40 bg-sky-950/60 text-sky-200 text-[10px] sm:text-xs font-mono hover:bg-sky-400 hover:text-black transition cursor-pointer"
              >
                {isLightboxZoomed ? (
                  <>
                    <ZoomOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">FIT SCREEN</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">ZOOM IN</span>
                  </>
                )}
              </button>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => {
                  setIsFullscreenLightbox(false);
                  setIsLightboxZoomed(false);
                }}
                aria-label="Close full size view"
                className="p-1 sm:p-1.5 rounded-full border border-zinc-700 bg-zinc-900/80 text-zinc-300 hover:text-white hover:border-sky-400 transition cursor-pointer"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>

          {/* Main Image Stage with Ambient Blur, Pan/Zoom & Swipe */}
          <div
            className={`relative flex-1 w-full overflow-auto flex items-center justify-center p-2 sm:p-6 ${
              isLightboxZoomed
                ? "cursor-grab active:cursor-grabbing"
                : "cursor-zoom-in"
            }`}
            onClick={(e) => {
              e.stopPropagation();
              setIsLightboxZoomed((prev) => !prev);
            }}
            onTouchStart={handleLightboxTouchStart}
            onTouchEnd={handleLightboxTouchEnd}
          >
            {/* Modern Aurora Glass Backdrop in Fit Mode */}
            {!isLightboxZoomed && (
              <GalleryAuroraBackdrop
                src={selectedProject.gallery[modalGalleryIndex].src}
                sizes="100vw"
                intensity="lightbox"
              />
            )}
            {/* Prev Chevron */}
            {selectedProject.gallery.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setModalGalleryIndex((prev) =>
                    prev > 0 ? prev - 1 : selectedProject.gallery!.length - 1,
                  );
                }}
                aria-label="Previous screenshot"
                className="absolute left-2 sm:left-6 z-30 p-2 sm:p-3 rounded-full bg-black/75 border border-sky-500/40 text-white hover:border-sky-400 hover:scale-110 active:scale-95 transition shadow-[0_0_20px_rgba(0,0,0,0.8)] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
              </button>
            )}

            {/* High-Resolution Screen Display */}
            <div
              className={`relative transition-all duration-300 flex items-center justify-center ${
                isLightboxZoomed
                  ? "w-[160vw] sm:w-[135vw] h-[160vh] sm:h-[135vh] max-w-none max-h-none shrink-0"
                  : "w-full h-full max-h-[78vh] sm:max-h-[82vh] px-8 sm:px-14"
              }`}
            >
              <Image
                src={selectedProject.gallery[modalGalleryIndex].src}
                alt={selectedProject.gallery[modalGalleryIndex].title}
                fill
                sizes="100vw"
                className="object-contain object-center"
                priority
              />
            </div>

            {/* Next Chevron */}
            {selectedProject.gallery.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setModalGalleryIndex((prev) =>
                    prev < selectedProject.gallery!.length - 1 ? prev + 1 : 0,
                  );
                }}
                aria-label="Next screenshot"
                className="absolute right-2 sm:right-6 z-30 p-2 sm:p-3 rounded-full bg-black/75 border border-sky-500/40 text-white hover:border-sky-400 hover:scale-110 active:scale-95 transition shadow-[0_0_20px_rgba(0,0,0,0.8)] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
              </button>
            )}
          </div>

          {/* Bottom Thumbnail Strip & Mobile Guidance */}
          <div
            className="px-3 sm:px-6 py-2 sm:py-2.5 border-t border-sky-500/20 bg-[#02050f]/95 z-20 shrink-0 flex items-center justify-between gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-1">
              {selectedProject.gallery.map((thumb, tIdx) => {
                const isCurrent = tIdx === modalGalleryIndex;
                return (
                  <button
                    key={thumb.src}
                    type="button"
                    onClick={() => setModalGalleryIndex(tIdx)}
                    aria-label={`View ${thumb.title}`}
                    className={`relative shrink-0 w-18 sm:w-24 aspect-2/1 rounded-md overflow-hidden border bg-[#020614] transition-all cursor-pointer ${
                      isCurrent
                        ? "border-sky-400 ring-2 ring-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.7)] scale-105 opacity-100"
                        : "border-sky-500/30 opacity-55 hover:opacity-95 hover:border-sky-400/60"
                    }`}
                  >
                    <Image
                      src={thumb.src}
                      alt={thumb.title}
                      fill
                      sizes="100px"
                      className="object-contain object-center"
                    />
                  </button>
                );
              })}
            </div>

            <span className="hidden sm:inline font-mono text-[9px] text-zinc-400 shrink-0">
              Tap image to toggle 100% zoom · Swipe or arrow keys to browse
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
