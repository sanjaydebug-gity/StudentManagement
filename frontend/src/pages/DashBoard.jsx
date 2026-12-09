import { useEffect, useState } from "react";
import socket from "../services/socket";
import { getDashboard } from "../services/StudentApi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Building2, Activity } from "lucide-react";

function DashBoard() {
  const [dashboard, setDashboard] = useState(null);
  const [socketStatus, setSocketStatus] = useState(() =>
    socket.connected ? "Live" : "Connecting"
  );
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    getDashboard()
      .then((response) => {
        if (isMounted) setDashboard(response.data);
      })
      .catch((requestError) => {
        if (isMounted) {
          setError(requestError.response?.data?.message || "Unable to load dashboard");
        }
      });

    const handleConnect = () => setSocketStatus("Live");
    const handleDisconnect = () => setSocketStatus("Offline");
    const handleConnectError = () => setSocketStatus("Offline");

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("connect_error", handleConnectError);
    socket.connect();

    return () => {
      isMounted = false;
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("connect_error", handleConnectError);
      socket.disconnect();
    };
  }, []);

  const stats = [
    {
      label: "Total Students",
      value: dashboard?.totalStudents ?? "—",
      icon: Users,
      tone: "bg-sky-100 text-sky-700"
    },
    {
      label: "Departments",
      value: dashboard?.departmentCount ?? "—",
      icon: Building2,
      tone: "bg-violet-100 text-violet-700"
    },
    {
      label: "System Status",
      value: socketStatus,
      icon: Activity,
      tone: "bg-emerald-100 text-emerald-700"
    }
  ];

  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <p className="text-sm font-medium text-sky-700">Overview</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-950">Student Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">Monitor enrollment and manage student records.</p>
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <Card key={label}>
            <CardContent className="flex items-center gap-4 py-5">
              <div className={`grid size-11 place-items-center rounded-xl ${tone}`}>
                <Icon className="size-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-1 text-2xl font-bold text-slate-950">{value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Recent Students</CardTitle>
          </CardHeader>
          <CardContent>
            {dashboard?.recentStudents?.length ? (
              <div className="divide-y">
                {dashboard.recentStudents.map((student) => (
                  <div key={student._id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                    {student.imageurl ? (
                      <img src={student.imageurl} alt="" className="size-10 rounded-full object-cover" />
                    ) : (
                      <div className="grid size-10 place-items-center rounded-full bg-sky-100 text-sm font-bold text-sky-700">
                        {student.name?.charAt(0)?.toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-slate-900">{student.name}</p>
                      <p className="truncate text-xs text-slate-500">{student.email}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                      {student.department}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">No students found.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Departments</CardTitle>
          </CardHeader>
          <CardContent>
            {dashboard?.departments?.length ? (
              <div className="flex flex-col gap-4">
                {dashboard.departments.map((department) => {
                  const percentage = dashboard.totalStudents
                    ? Math.round((department.value / dashboard.totalStudents) * 100)
                    : 0;
                  return (
                    <div key={department.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-700">{department.name}</span>
                        <span className="text-slate-500">{department.value}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-sky-500" style={{ width: `${percentage}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-slate-500">No department data.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default DashBoard;