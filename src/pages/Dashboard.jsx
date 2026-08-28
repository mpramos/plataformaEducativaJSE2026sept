import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CourseProgressCard } from "../components/dashboard/CourseProgressCard";
import { StatCard } from "../components/dashboard/StatCard";
import { useAuth } from "../hooks/useAuth";
import { getProfileName } from "../services/profileService";
import { getDashboardData } from "../services/progressService";

const emptyDashboard = {
  activeCourses: 0,
  completedLessons: 0,
  courses: [],
  nextLesson: null,
  percentage: 0,
  totalLessons: 0,
};

export function Dashboard() {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState(emptyDashboard);
  const [displayName, setDisplayName] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      const [dashboardResult, profileResult] = await Promise.allSettled([
        getDashboardData(user.id),
        getProfileName(user.id),
      ]);

      if (!active) return;

      if (profileResult.status === "fulfilled" && profileResult.value) {
        setDisplayName(formatFirstName(profileResult.value));
      }

      if (dashboardResult.status === "fulfilled") {
        setDashboard(dashboardResult.value);
      } else {
        setErrorMessage(
          "No pudimos cargar el resumen de tu aprendizaje. Inténtalo nuevamente.",
        );
      }

      setLoading(false);
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, [user.id]);

  if (loading) {
    return (
      <p className="text-slate-600" role="status">
        Cargando dashboard...
      </p>
    );
  }

  return (
    <section aria-labelledby="dashboard-title">
      <h1
        className="text-3xl font-bold tracking-tight text-slate-900"
        id="dashboard-title"
      >
        {displayName ? `Hola, ${displayName}` : "Hola"}
      </h1>
      <p className="mt-3 text-slate-600">
        Este es el resumen de tu aprendizaje.
      </p>

      {errorMessage && (
        <p
          className="mt-8 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          {errorMessage}
        </p>
      )}

      {!errorMessage && (
        <>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard label="Cursos activos" value={dashboard.activeCourses} />
            <StatCard
              label="Lecciones completadas"
              value={dashboard.completedLessons}
            />
            <StatCard
              label="Progreso general"
              value={`${dashboard.percentage}%`}
            />
          </div>

          {dashboard.courses.length === 0 ? (
            <section
              className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              aria-labelledby="empty-dashboard-title"
            >
              <h2
                className="text-xl font-semibold text-slate-900"
                id="empty-dashboard-title"
              >
                Aún no has comenzado ningún curso
              </h2>
              <p className="mt-2 text-slate-600">
                Explora los cursos disponibles y comienza con tu primera
                lección.
              </p>
              <Link
                className="mt-5 inline-flex rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                to="/app/courses"
              >
                Explorar cursos
              </Link>
            </section>
          ) : (
            <>
              <ContinueLearning lesson={dashboard.nextLesson} />

              <section className="mt-10" aria-labelledby="my-courses-title">
                <h2
                  className="text-2xl font-bold tracking-tight text-slate-900"
                  id="my-courses-title"
                >
                  Mis cursos
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {dashboard.courses.map((course) => (
                    <CourseProgressCard course={course} key={course.id} />
                  ))}
                </div>
              </section>
            </>
          )}
        </>
      )}
    </section>
  );
}

function ContinueLearning({ lesson }) {
  return (
    <section className="mt-10" aria-labelledby="continue-learning-title">
      <h2
        className="text-2xl font-bold tracking-tight text-slate-900"
        id="continue-learning-title"
      >
        Continuar estudiando
      </h2>

      {lesson ? (
        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-indigo-700">
            {lesson.courseTitle}
          </p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900">
            {lesson.title}
          </h3>
          <p className="mt-2 text-slate-600">
            Módulo {lesson.modulePosition} — {lesson.moduleTitle}
          </p>
          <Link
            className="mt-5 inline-flex rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            to={`/app/lessons/${lesson.id}`}
          >
            Continuar
          </Link>
        </article>
      ) : (
        <p className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 font-medium text-emerald-800">
          ¡Has completado todas tus lecciones disponibles!
        </p>
      )}
    </section>
  );
}

function formatFirstName(fullName) {
  const [firstName] = fullName.split(/\s+/);

  return firstName.charAt(0).toUpperCase() + firstName.slice(1);
}
