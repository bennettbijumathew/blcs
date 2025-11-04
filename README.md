# BLCS - Bengali Language & Cultural School Management System

[![Build Status](https://github.com/joonochakma/blcs/workflows/ProjectA-B-build/badge.svg)](https://github.com/joonochakma/blcs/actions)
[![Security Scan](https://github.com/joonochakma/blcs/workflows/CodeQL/badge.svg)](https://github.com/joonochakma/blcs/security/code-scanning)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A comprehensive school management system built for Bengali Language & Cultural School, featuring multi-role dashboards, integrated Moodle LMS, and cloud-native architecture.

## Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Cloud         │
│   (Next.js)     │◄──►│   (Express.js)  │◄──►│   (AWS)         │
│                 │    │                 │    │                 │
│ • Admin Portal  │    │ • REST APIs     │    │ • Lambda        │
│ • Teacher Portal│    │ • Authentication│    │ • DynamoDB      │
│ • Guardian Portal│   │ • File Upload   │    │ • S3            │
│ • Student Portal│    │ • Moodle Sync   │    │ • Cognito       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

##  Project Structure

### Frontend (`app-blcs/`)
**Next.js 15 + TypeScript + Tailwind CSS**
- **Multi-role dashboards**: Admin, Teacher, Guardian, Student portals
- **Real-time features**: Live attendance, behavior tracking, notifications
- **Responsive design**: Mobile-first approach with Tailwind CSS
- **Authentication**: AWS Cognito integration with role-based access

### Backend (`svc-blcs/`)
**Express.js + TypeScript + AWS SDK**
- **RESTful APIs**: CRUD operations for all entities
- **File management**: S3 integration for resources and backlog
- **Authentication**: JWT verification with AWS Cognito
- **Database**: DynamoDB with optimized queries
- **Moodle integration**: Sync users and courses

### Infrastructure (`aws/`)
**AWS CDK + TypeScript**
- **Serverless architecture**: Lambda functions with API Gateway
- **Database**: DynamoDB tables
- **Storage**: S3 buckets for file management
- **Authentication**: Cognito User Pools with groups
- **Monitoring**: CloudWatch logs and metrics
- **Moodle hosting**: ECS Fargate with Aurora PostgreSQL

## Quick Start

### Prerequisites
- Node.js 18+ 
- AWS CLI configured
- Docker (for Moodle)


### 2. Setup Backend
```bash
cd svc-blcs
npm install
cp .env.sample .env
# Configure your AWS credentials in .env
npm run dev
```

### 3. Setup Frontend
```bash
cd app-blcs
npm install
cp .env.sample .env.local
# Configure API endpoints in .env.local
npm run dev
```

### 4. Deploy Infrastructure (Optional)
```bash
cd aws
npm install
npx cdk bootstrap
npx cdk deploy --all
```

## Technology Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Headless UI, Heroicons
- **State Management**: SWR for data fetching
- **Authentication**: AWS Amplify
- **Charts**: Chart.js, Recharts

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js 5
- **Language**: TypeScript
- **Database**: AWS DynamoDB
- **Storage**: AWS S3
- **Authentication**: AWS Cognito + JWT
- **File Upload**: Multer
- **Testing**: Vitest

### Infrastructure
- **Cloud Provider**: AWS
- **IaC**: AWS CDK (TypeScript)
- **Compute**: Lambda Functions, ECS Fargate
- **Database**: DynamoDB, Aurora PostgreSQL
- **Storage**: S3
- **Authentication**: Cognito
- **Monitoring**: CloudWatch





