-- ============================================
-- TeamForge Database Schema
-- Database: teamforge_db
-- Engine: InnoDB | Charset: utf8mb4
-- ============================================

CREATE DATABASE IF NOT EXISTS teamforge_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE teamforge_db;

-- ============================================
-- 1. USERS TABLE
-- ============================================
CREATE TABLE Users (
    user_id         INT AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(100) NOT NULL,
    email           VARCHAR(150) NOT NULL UNIQUE,
    password_hash   VARCHAR(255) NOT NULL,
    is_active       BOOLEAN DEFAULT TRUE,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_users_email (email)
) ENGINE=InnoDB;

-- ============================================
-- 2. PROFILES TABLE
-- ============================================
CREATE TABLE Profiles (
    profile_id          INT AUTO_INCREMENT PRIMARY KEY,
    user_id             INT NOT NULL UNIQUE,
    branch              VARCHAR(100),
    year                INT CHECK (year BETWEEN 1 AND 4),
    roll_number         VARCHAR(50) UNIQUE,
    experience_level    ENUM('Beginner', 'Intermediate', 'Advanced') DEFAULT 'Beginner',
    github_link         VARCHAR(255),
    portfolio_link      VARCHAR(255),
    bio                 TEXT,
    availability        ENUM('Available', 'Busy', 'Not Available') DEFAULT 'Available',
    looking_for_team    BOOLEAN DEFAULT TRUE,
    already_in_team     BOOLEAN DEFAULT FALSE,
    created_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    INDEX idx_profiles_year (year),
    INDEX idx_profiles_availability (availability)
) ENGINE=InnoDB;

-- ============================================
-- 3. SKILLS TABLE
-- ============================================
CREATE TABLE Skills (
    skill_id     INT AUTO_INCREMENT PRIMARY KEY,
    skill_name   VARCHAR(100) NOT NULL UNIQUE,
    category     VARCHAR(100),
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_skills_name (skill_name)
) ENGINE=InnoDB;

-- ============================================
-- 4. USER_SKILLS TABLE
-- ============================================
CREATE TABLE UserSkills (
    user_skill_id    INT AUTO_INCREMENT PRIMARY KEY,
    user_id          INT NOT NULL,
    skill_id         INT NOT NULL,
    proficiency      ENUM('Beginner', 'Intermediate', 'Advanced') DEFAULT 'Intermediate',
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (skill_id) REFERENCES Skills(skill_id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_skill (user_id, skill_id),
    INDEX idx_userskills_user (user_id),
    INDEX idx_userskills_skill (skill_id)
) ENGINE=InnoDB;

-- ============================================
-- 5. PROJECTS TABLE
-- ============================================
CREATE TABLE Projects (
    project_id          INT AUTO_INCREMENT PRIMARY KEY,
    leader_id           INT NOT NULL,
    title                VARCHAR(200) NOT NULL,
    description          TEXT NOT NULL,
    domain               VARCHAR(100),
    team_size            INT NOT NULL DEFAULT 1,
    members_required     INT NOT NULL DEFAULT 1,
    deadline             DATE,
    project_status        ENUM('Open', 'In Progress', 'Team Formed', 'Completed', 'Cancelled') DEFAULT 'Open',
    created_at           TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (leader_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    INDEX idx_projects_status (project_status),
    INDEX idx_projects_domain (domain),
    INDEX idx_projects_leader (leader_id)
) ENGINE=InnoDB;

-- ============================================
-- 6. PROJECT_SKILLS TABLE
-- ============================================
CREATE TABLE ProjectSkills (
    project_skill_id    INT AUTO_INCREMENT PRIMARY KEY,
    project_id          INT NOT NULL,
    skill_id            INT NOT NULL,
    importance          ENUM('Must Have', 'Good to Have') DEFAULT 'Must Have',
    created_at           TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (project_id) REFERENCES Projects(project_id) ON DELETE CASCADE,
    FOREIGN KEY (skill_id) REFERENCES Skills(skill_id) ON DELETE CASCADE,
    UNIQUE KEY unique_project_skill (project_id, skill_id),
    INDEX idx_projectskills_project (project_id),
    INDEX idx_projectskills_skill (skill_id)
) ENGINE=InnoDB;

-- ============================================
-- 7. APPLICATIONS TABLE
-- ============================================
CREATE TABLE Applications (
    application_id    INT AUTO_INCREMENT PRIMARY KEY,
    project_id        INT NOT NULL,
    applicant_id      INT NOT NULL,
    message           TEXT,
    status            ENUM('Pending', 'Accepted', 'Rejected', 'Withdrawn') DEFAULT 'Pending',
    applied_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    responded_at      TIMESTAMP NULL,

    FOREIGN KEY (project_id) REFERENCES Projects(project_id) ON DELETE CASCADE,
    FOREIGN KEY (applicant_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    UNIQUE KEY unique_application (project_id, applicant_id),
    INDEX idx_applications_status (status),
    INDEX idx_applications_applicant (applicant_id)
) ENGINE=InnoDB;

-- ============================================
-- 8. INVITATIONS TABLE
-- ============================================
CREATE TABLE Invitations (
    invitation_id     INT AUTO_INCREMENT PRIMARY KEY,
    project_id        INT NOT NULL,
    invited_user_id   INT NOT NULL,
    invited_by        INT NOT NULL,
    message           TEXT,
    status            ENUM('Pending', 'Accepted', 'Rejected', 'Cancelled') DEFAULT 'Pending',
    sent_at           TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    responded_at      TIMESTAMP NULL,

    FOREIGN KEY (project_id) REFERENCES Projects(project_id) ON DELETE CASCADE,
    FOREIGN KEY (invited_user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (invited_by) REFERENCES Users(user_id) ON DELETE CASCADE,
    UNIQUE KEY unique_invitation (project_id, invited_user_id),
    INDEX idx_invitations_status (status),
    INDEX idx_invitations_invited_user (invited_user_id)
) ENGINE=InnoDB;

-- ============================================
-- 9. TEAMS TABLE
-- ============================================
CREATE TABLE Teams (
    team_id        INT AUTO_INCREMENT PRIMARY KEY,
    project_id     INT NOT NULL UNIQUE,
    leader_id      INT NOT NULL,
    team_name      VARCHAR(150),
    status         ENUM('Forming', 'Active', 'Completed', 'Disbanded') DEFAULT 'Forming',
    formed_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (project_id) REFERENCES Projects(project_id) ON DELETE CASCADE,
    FOREIGN KEY (leader_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    INDEX idx_teams_status (status)
) ENGINE=InnoDB;

-- ============================================
-- 9b. TEAM_MEMBERS TABLE
-- ============================================
CREATE TABLE TeamMembers (
    team_member_id    INT AUTO_INCREMENT PRIMARY KEY,
    team_id           INT NOT NULL,
    user_id           INT NOT NULL,
    role_in_team      ENUM('Leader', 'Member') DEFAULT 'Member',
    joined_at         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (team_id) REFERENCES Teams(team_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    UNIQUE KEY unique_team_member (team_id, user_id),
    INDEX idx_teammembers_team (team_id),
    INDEX idx_teammembers_user (user_id)
) ENGINE=InnoDB;

-- ============================================
-- 10. NOTIFICATIONS TABLE
-- ============================================
CREATE TABLE Notifications (
    notification_id   INT AUTO_INCREMENT PRIMARY KEY,
    user_id            INT NOT NULL,
    type               ENUM(
                           'APPLICATION_RECEIVED',
                           'APPLICATION_ACCEPTED',
                           'APPLICATION_REJECTED',
                           'INVITATION_RECEIVED',
                           'INVITATION_ACCEPTED',
                           'INVITATION_REJECTED',
                           'TEAM_FORMED',
                           'PROJECT_UPDATE'
                       ) NOT NULL,
    title              VARCHAR(200) NOT NULL,
    message            TEXT,
    reference_id       INT,
    is_read            BOOLEAN DEFAULT FALSE,
    created_at         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    INDEX idx_notifications_user (user_id),
    INDEX idx_notifications_read (is_read)
) ENGINE=InnoDB;