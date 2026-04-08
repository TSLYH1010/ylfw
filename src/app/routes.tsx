import { createBrowserRouter, Navigate } from "react-router";
import { MainLayout } from "./layout/MainLayout";
import { Home } from "./pages/Home";
import { Emergency } from "./pages/Emergency";
import { Knowledge } from "./pages/Knowledge";
import { MedicalServices } from "./pages/MedicalServices";
import { HealthProfile } from "./pages/HealthProfile";
import { Settings } from "./pages/Settings";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";

// New Pages
import { PhysicalExam } from "./pages/services/PhysicalExam";
import { Vaccination } from "./pages/services/Vaccination";
import { LabReport } from "./pages/services/LabReport";
import { FamilyDoctor } from "./pages/services/FamilyDoctor";
import { FluVaccineNotice } from "./pages/news/FluVaccineNotice";
import { CPRWorkshop } from "./pages/news/CPRWorkshop";
import { RoutePlanning } from "./pages/emergency/RoutePlanning";

// Knowledge Sub-pages
import { AdultFirstAid } from "./pages/knowledge/AdultFirstAid";
import { InfantFirstAid } from "./pages/knowledge/InfantFirstAid";
import { PetFirstAid } from "./pages/knowledge/PetFirstAid";
import { EmergencyProcedures } from "./pages/knowledge/EmergencyProcedures";

// Knowledge Resource Formats
import { VideoLessons } from "./pages/knowledge/VideoLessons";
import { TextManuals } from "./pages/knowledge/TextManuals";
import { AudioGuidance } from "./pages/knowledge/AudioGuidance";

// Medical Sub-pages
import { AppointmentRegistration } from "./pages/services/AppointmentRegistration";
import { HomeMedical } from "./pages/services/HomeMedical";

// Profile Sub-pages
import { HealthRecords } from "./pages/profile/HealthRecords";
import { LabReports } from "./pages/profile/LabReports";
import { VaccinationRecords } from "./pages/profile/VaccinationRecords";
import { MedicalHistory } from "./pages/profile/MedicalHistory";
import { ElderExamPriority } from "./pages/profile/ElderExamPriority";

// Settings Sub-pages
import { UserProfile } from "./pages/settings/UserProfile";
import { EmergencyContacts } from "./pages/settings/EmergencyContacts";
import { TriggerResponse } from "./pages/settings/TriggerResponse";
import { NotificationCenter } from "./pages/settings/NotificationCenter";
import { OperationLogs } from "./pages/settings/OperationLogs";
import { PrivacyTerms } from "./pages/settings/PrivacyTerms";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "emergency",
        children: [
          {
            index: true,
            Component: Emergency,
            handle: { breadcrumb: "急救服务" }
          },
          {
            path: "route-planning",
            Component: RoutePlanning,
            handle: { breadcrumb: "路径规划" }
          }
        ]
      },
      {
        path: "knowledge",
        children: [
          {
            index: true,
            Component: Knowledge,
            handle: { breadcrumb: "急救知识学习" }
          },
          {
            path: "adult",
            Component: AdultFirstAid,
            handle: { breadcrumb: "成人急救" }
          },
          {
            path: "infant",
            Component: InfantFirstAid,
            handle: { breadcrumb: "婴幼儿急救" }
          },
          {
            path: "pet",
            Component: PetFirstAid,
            handle: { breadcrumb: "宠物急救" }
          },
          {
            path: "procedures",
            Component: EmergencyProcedures,
            handle: { breadcrumb: "急救流程" }
          },
          {
            path: "videos",
            Component: VideoLessons,
            handle: { breadcrumb: "视频教学" }
          },
          {
            path: "manuals",
            Component: TextManuals,
            handle: { breadcrumb: "图文手册" }
          },
          {
            path: "audio",
            Component: AudioGuidance,
            handle: { breadcrumb: "语音指导" }
          }
        ]
      },
      {
        path: "services",
        children: [
          {
            index: true,
            Component: MedicalServices,
            handle: { breadcrumb: "联系医疗服务" }
          },
          {
            path: "physical-exam",
            Component: PhysicalExam,
            handle: { breadcrumb: "体检预约" }
          },
          {
            path: "vaccination",
            Component: Vaccination,
            handle: { breadcrumb: "疫苗接种" }
          },
          {
            path: "lab-report",
            Component: LabReport,
            handle: { breadcrumb: "化验报告" }
          },
          {
            path: "family-doctor",
            Component: FamilyDoctor,
            handle: { breadcrumb: "家庭医生" }
          },
          {
            path: "appointment",
            Component: AppointmentRegistration,
            handle: { breadcrumb: "预约挂号" }
          },
          {
            path: "home-medical",
            Component: HomeMedical,
            handle: { breadcrumb: "上门医疗" }
          }
        ]
      },
      {
        path: "news/flu-vaccine",
        Component: FluVaccineNotice,
        handle: { breadcrumb: "流感疫苗通知" }
      },
      {
        path: "news/cpr-workshop",
        Component: CPRWorkshop,
        handle: { breadcrumb: "CPR 培训" }
      },
      {
        path: "profile",
        children: [
          {
            index: true,
            Component: HealthProfile,
            handle: { breadcrumb: "健康档案" }
          },
          {
            path: "records",
            Component: HealthRecords,
            handle: { breadcrumb: "健康档案管理" }
          },
          {
            path: "reports",
            Component: LabReports,
            handle: { breadcrumb: "检查报告查询" }
          },
          {
            path: "vaccinations",
            Component: VaccinationRecords,
            handle: { breadcrumb: "疫苗接种记录" }
          },
          {
            path: "history",
            Component: MedicalHistory,
            handle: { breadcrumb: "就诊历史追溯" }
          },
          {
            path: "exam-priority",
            Component: ElderExamPriority,
            handle: { breadcrumb: "老年体检优先通道" }
          }
        ]
      },
      {
        path: "settings",
        children: [
          {
            index: true,
            Component: Settings,
            handle: { breadcrumb: "系统设置" }
          },
          {
            path: "profile",
            Component: UserProfile,
            handle: { breadcrumb: "个人信息" }
          },
          {
            path: "contacts",
            Component: EmergencyContacts,
            handle: { breadcrumb: "紧急联系人" }
          },
          {
            path: "trigger",
            Component: TriggerResponse,
            handle: { breadcrumb: "环境响应设置" }
          },
          {
            path: "notifications",
            Component: NotificationCenter,
            handle: { breadcrumb: "通知中心" }
          },
          {
            path: "logs",
            Component: OperationLogs,
            handle: { breadcrumb: "历史记录" }
          },
          {
            path: "privacy",
            Component: PrivacyTerms,
            handle: { breadcrumb: "隐私条款" }
          }
        ]
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);
