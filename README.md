# Guidepost Suite 🎯

A complete project management suite combining **Kanban boards**, **solution documentation with PlantUML**, and **sprint story management** - all in one beautiful, modern application.

![Version](https://img.shields.io/badge/version-0.1.0-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-16.0.7-black.svg)
![React](https://img.shields.io/badge/React-19.2.0-61dafb.svg)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-316192.svg)

## ✨ Features

### 🔐 Authentication
- **Secure user authentication** with NextAuth v5
- Password hashing with bcrypt
- Session management with JWT
- Beautiful login and signup pages
- Protected routes with middleware

### 📋 Kanban Boards (Phase 1 - ✅ Complete)
- **Create multiple boards** with custom colors
- **Drag-and-drop cards** between columns
- **Swimlanes** for organizing work
- **Card priorities** (Low, Medium, High, Urgent)
- **Due dates** and **assignees**
- **Real-time position updates**
- Default columns: To Do, In Progress, Done

### 📚 Solution Documentation (Phase 2 - ✅ Complete)
- **Create solution documents** with versioning
- **PlantUML integration** for diagrams
  - Component diagrams
  - Sequence diagrams
  - Class diagrams
  - And more!
- **Version history** tracking
- **Draft/Published** status
- **Link solutions to stories**

### ⚡ Sprint Stories (Phase 3 - ✅ Complete)
- **Product backlog** management
- **Story states**: Backlog → Ready → In Sprint → Done
- **Story points** estimation
- **Epic organization**
- **Link to solution architectures**
- **Connect stories to Kanban cards**
- **Priority levels**

## 🏗️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 16 + React 19 | Server components, API routes |
| **Styling** | Tailwind CSS 4 | Utility-first CSS, responsive design |
| **Database** | PostgreSQL 15 | Relational data with JSONB support |
| **ORM** | Prisma 6 | Type-safe database queries |
| **Authentication** | NextAuth v5 | Secure authentication |
| **Drag & Drop** | @dnd-kit | Accessible drag-and-drop |
| **Diagrams** | PlantUML Server | Architecture diagrams |
| **Deployment** | Docker Compose | Containerized deployment |

## 🚀 Quick Start

### Prerequisites
- Docker Desktop installed
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo>
   cd GuidepostSuite
   ```

2. **Start the application**
   ```bash
   docker-compose up --build
   ```

3. **Access the app**
   - Open http://localhost:3000
   - Create an account
   - Start organizing your work!

The Docker setup includes:
- PostgreSQL database (port 5432)
- PlantUML server (port 8080)
- Next.js app (port 3000)

## 📊 Database Schema

The application uses a comprehensive Prisma schema with the following models:

### Core Models
- **User** - Authentication and user profiles
- **Board** - Kanban boards
- **Column** - Board columns
- **Swimlane** - Horizontal organization
- **Card** - Kanban cards with priorities
- **Solution** - Documentation pages
- **Diagram** - PlantUML diagrams
- **SolutionVersion** - Version history
- **Epic** - Story grouping
- **Story** - Sprint stories with backlog

### Relationships
```
User ─┬─ Board ─┬─ Column ─── Card
      │         └─ Swimlane ─┘
      ├─ Solution ─┬─ Diagram
      │            └─ SolutionVersion
      └─ Story ─┬─ Epic
                ├─ Solution (many-to-many)
                └─ Card (one-to-one)
```

## 🎨 Key Features Deep Dive

### Kanban Boards
- **Visual organization** - See all work at a glance
- **Drag-and-drop** - Move cards with ease
- **Swimlanes** - Organize by team, priority, or any dimension
- **Card metadata** - Description, priority, due date, assignee
- **Board customization** - Custom colors and descriptions

### Solution Documentation
- **Rich content** - Store architecture decisions
- **PlantUML diagrams** - Visualize system architecture
- **Version control** - Track changes over time
- **Linking** - Connect solutions to stories and cards

### Sprint Planning
- **Backlog management** - Organize future work
- **Story workflow** - Move through stages
- **Point estimation** - Size stories
- **Epic grouping** - Organize related stories
- **Kanban integration** - Convert stories to cards

## 🔧 Development

### Project Structure
```
GuidepostSuite/
├── docker-compose.yml      # Container orchestration
├── Dockerfile.dev          # Development container
├── prisma/
│   └── schema.prisma       # Database schema
├── src/
│   ├── app/
│   │   ├── (auth)/         # Auth pages (login, signup)
│   │   ├── (dashboard)/    # Main app pages
│   │   │   ├── boards/     # Kanban boards
│   │   │   ├── solutions/  # Documentation
│   │   │   └── stories/    # Sprint stories
│   │   └── api/            # API routes
│   ├── components/         # React components
│   ├── lib/                # Utilities (auth, prisma)
│   └── types/              # TypeScript definitions
└── package.json
```

### Available Scripts

Inside the container or locally:

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server

# Database
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:migrate   # Create migration
npm run db:studio    # Open Prisma Studio
```

### Docker Commands

```bash
# Start all services
docker-compose up

# Rebuild and start
docker-compose up --build

# Stop services
docker-compose down

# View logs
docker logs guidepostsuite-app

# Execute commands in container
docker exec guidepostsuite-app npm run db:studio
```

## 🎯 Usage Guide

### 1. Create a Kanban Board
1. Navigate to **Boards**
2. Click **New Board**
3. Choose a name and color
4. Add cards to columns
5. Drag cards to organize

### 2. Document Solutions
1. Navigate to **Solutions**
2. Click **New Solution**
3. Add architecture details
4. Create PlantUML diagrams
5. Link to related stories

### 3. Manage Stories
1. Navigate to **Stories**
2. Click **New Story**
3. Add title and points
4. Move through backlog → ready → in sprint
5. Link to solutions and boards

## 🔐 Security

- **Password hashing** with bcrypt (cost factor: 12)
- **JWT sessions** with secure token storage
- **Protected API routes** - All routes check authentication
- **CSRF protection** - Built into NextAuth
- **Environment variables** - Sensitive data in .env

## 🚢 Deployment

### Environment Variables

Create a `.env` file:

```env
DATABASE_URL="postgresql://postgres:postgres@postgres:5432/guidepostsuite?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-change-in-production"
PLANTUML_SERVER_URL="http://plantuml:8080"
```

### Production Deployment

1. **Update environment variables** for production
2. **Build the application**
   ```bash
   docker-compose -f docker-compose.prod.yml up --build
   ```
3. **Run migrations**
   ```bash
   docker exec guidepostsuite-app npx prisma migrate deploy
   ```

## 📈 Future Enhancements

### Planned Features
- [ ] Real-time collaboration with WebSockets
- [ ] Comment system on cards and stories
- [ ] File attachments
- [ ] Advanced search and filtering
- [ ] Email notifications
- [ ] Calendar view for due dates
- [ ] Burndown charts
- [ ] Export to PDF/Excel
- [ ] API webhooks
- [ ] Mobile app

### Phase 2 Enhancements
- [ ] Full TipTap rich text editor
- [ ] Live PlantUML preview
- [ ] More diagram types
- [ ] Diagram templates
- [ ] Export diagrams as PNG/SVG

### Phase 3 Enhancements
- [ ] Sprint planning poker
- [ ] Velocity tracking
- [ ] Release planning
- [ ] Story dependencies
- [ ] Automated sprint reports

## 🤝 Contributing

This is a personal project, but suggestions are welcome!

## 📝 License

This project is private and proprietary.

## 🙏 Acknowledgments

- **Next.js** team for the amazing framework
- **Prisma** for the excellent ORM
- **PlantUML** for diagram rendering
- **dnd-kit** for drag-and-drop functionality
- **Tailwind CSS** for beautiful styling

---

**Built with ❤️ using Next.js, React, PostgreSQL, and Docker**

Visit http://localhost:3000 to get started!
