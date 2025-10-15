An enterprise-grade Retrieval-Augmented Generation (RAG) question-answering application featuring a robust backend API, persistent database storage, and an elegant user interface designed for production environments.

![Next.js](https://img.shields.io/badge/Next.js-15.5-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.1-blue?logo=react)
![Prisma](https://img.shields.io/badge/Prisma-6.1-2D3748?logo=prisma)
![Gemini](https://img.shields.io/badge/Gemini-2.5%20Flash-4285F4?logo=google)

## ✨ Key Features

### 🎨 Intuitive User Interface
- **Floating Chat Widget**: Sleek, accessible chatbox positioned in the bottom-right corner
- **Information Dashboard**: Stunning gradient-themed landing page displaying system details
- **Mobile-Responsive**: Fully optimized for desktop, tablet, and mobile devices
- **Contemporary Design**: Eye-catching purple-to-pink gradient theme with fluid animations

### 🔧 Comprehensive Backend Architecture
- **RESTful API**: Eight fully-documented endpoints supporting all core operations
- **Persistent Data Storage**: Complete session and query history maintained in database
- **Advanced Session Management**: Robust tracking system with full query history retention
- **Performance Analytics**: Processing time metrics captured for every query

### 🧠 Intelligent AI Integration
- **LLM-as-Retriever Pattern**: Leverages Gemini AI for both information retrieval and response generation
- **Context-Aware Responses**: Ensures answers are strictly grounded in source document content
- **Intelligent Extraction**: Automatically identifies and surfaces the 3-4 most relevant content paragraphs
- **Fault-Tolerant Design**: Implements exponential backoff with up to 5 retry attempts for reliability

### 📊 Built-in Analytics Capabilities
- **Complete Query Archive**: Every question-answer pair stored with associated context
- **Error Tracking**: Failed queries logged with detailed error diagnostics
- **Performance Monitoring**: Processing duration tracked for all queries
- **Visual Database Explorer**: Interactive database inspection via Prisma Studio

## 🚀 Getting Started

### System Requirements
- Node.js version 18 or higher
- npm or yarn package manager

### Setup Instructions

1. **Install Project Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   
   Create or update the `.env` file with your Gemini API credentials:
   ```env
   DATABASE_URL="file:./dev.db"
   GEMINI_API_KEY="your-api-key-here"
   ```

3. **Initialize Database Schema**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Launch Development Server**
   ```bash
   npm run dev
   ```

5. **Access the Application**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
unthinkable-master/
├── app/
│   ├── api/                    # Backend REST API
│   │   ├── sessions/           # Session management endpoints
│   │   ├── query/              # Query processing endpoints
│   │   └── document/           # Document loading endpoints
│   ├── page.js                 # Main UI (chatbox & info page)
│   ├── layout.js               # App layout
│   └── globals.css             # Global styles
├── lib/
│   ├── db.js                   # Prisma database client
│   └── llm.js                  # LLM utility functions
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── dev.db                  # SQLite database (generated)
├── .env                        # Environment variables
├── package.json                # Dependencies
├── API_DOCUMENTATION.md        # API reference
├── SETUP_GUIDE.md             # Detailed setup guide
├── ARCHITECTURE.md            # System architecture
└── README.md                   # This file
```

## 🔌 API Reference

### Session Management Endpoints
- `POST /api/sessions` - Initialize a new session
- `GET /api/sessions` - Retrieve all sessions
- `GET /api/sessions/[id]` - Fetch a specific session by ID
- `PATCH /api/sessions/[id]` - Modify session details
- `DELETE /api/sessions/[id]` - Remove a session

### Document Management Endpoints
- `POST /api/document/load` - Load and index document content

### Query Processing Endpoints
- `POST /api/query` - Execute RAG-based query processing
- `GET /api/query?sessionId=xxx` - Retrieve query history for a session

**For comprehensive API documentation, please refer to [API_DOCUMENTATION.md](./API_DOCUMENTATION.md).**

## 💾 Database Schema

### Session Table
```sql
Session {
  id              String (Primary Key)
  documentChunks  Int
  isActive        Boolean
  createdAt       DateTime
  updatedAt       DateTime
  queries         Query[]
}
```

### Query Table
```sql
Query {
  id              String (Primary Key)
  sessionId       String (Foreign Key)
  question        String
  context         String
  answer          String
  processingTime  Int
  errorMessage    String?
  isLoading       Boolean
  createdAt       DateTime
}
```

## 🧪 Testing & Development Tools

### API Testing
```bash
node test-api.js
```

### Database Inspection
```bash
npx prisma studio
```
Access the visual database browser at http://localhost:5555

### Sample API Request
```bash
curl -X POST http://localhost:3000/api/sessions \
  -H "Content-Type: application/json" \
  -d '{"documentChunks": 0}'
```

## 🎯 System Workflow

1. **Application Launch** → Frontend automatically creates a user session
2. **Document Loading** → Content is parsed into chunks and persisted to database
3. **User Query Submission** → Question is transmitted to backend API
4. **Backend Processing Pipeline**:
   - LLM extracts contextually relevant information
   - LLM generates accurate answer based on extracted context
   - Query and response are saved to database
5. **Response Delivery** → User receives the generated answer
6. **Data Persistence** → All interactions are stored for future analytics

## 🛠️ Technical Stack

- **Frontend Framework**: React 19, Next.js 15, Tailwind CSS
- **Backend Infrastructure**: Next.js API Routes
- **Database**: SQLite (development), Prisma ORM
- **AI Engine**: Google Gemini 2.5 Flash
- **Styling Framework**: Tailwind CSS 4

## 📖 Documentation

- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Complete API reference
- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Detailed setup instructions
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - System architecture diagrams
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Implementation overview

## 🔐 Security Features

- ✅ Server-side API key storage (never exposed to client)
- ✅ Environment-based configuration management
- ✅ Comprehensive input validation across all endpoints
- ✅ SQL injection prevention via Prisma ORM
- ✅ Sanitized error responses to prevent information leakage

## 📈 Performance & Reliability

- **Intelligent Retry Mechanism**: Exponential backoff strategy with up to 5 retry attempts
- **Performance Metrics**: Comprehensive timing data collected for all queries
- **Error Logging**: Detailed error tracking and diagnostics
- **Optimized Database Queries**: Strategic indexing for improved performance

## 🚀 Production Deployment Guide

To prepare this application for production deployment, complete the following steps:

1. **Migrate to PostgreSQL Database**
   ```env
   DATABASE_URL="postgresql://user:password@host:5432/db"
   ```

2. **Implement Redis Caching Layer**
3. **Configure API Rate Limiting**
4. **Integrate User Authentication System**
5. **Establish CORS Policies**
6. **Deploy Application Monitoring** (recommended: Sentry)
7. **Enable Database Connection Pooling**

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Google Gemini AI](https://ai.google.dev/)
- Database with [Prisma](https://www.prisma.io/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

## 📞 Support & Troubleshooting

If you encounter any issues or have questions:
1. Consult the [comprehensive documentation](./API_DOCUMENTATION.md)
2. Inspect the database using `npx prisma studio`
3. Review browser console for client-side errors
4. Examine server logs for backend diagnostics

---

**Project Status**: ✅ Production Ready

Crafted with ❤️ using Next.js, Prisma, and Gemini AI
