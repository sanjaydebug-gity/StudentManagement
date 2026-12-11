import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getProfile } from "@/services/StudentApi";

function Profile() {
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchProfile() {
    setLoading(true);
    setError("");
    try {
      const data = await getProfile();
      setStudent(data.student || null);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Unable to load profile");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let isMounted = true;
    getProfile()
      .then((data) => {
        if (isMounted) setStudent(data.student || null);
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.response?.data?.message || err.message || "Unable to load profile");
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="p-6 flex flex-col gap-4 max-w-lg">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-950">My Profile</h1>
        <Button variant="outline" onClick={fetchProfile} disabled={loading}>
          {loading ? "Refreshing..." : "Refresh Profile"}
        </Button>
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      {student && (
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            {student.imageurl ? (
              <img
                src={student.imageurl}
                alt={student.name}
                className="h-14 w-14 rounded-full object-cover border"
              />
            ) : (
              <div className="grid size-14 place-items-center rounded-full bg-sky-100 text-lg font-bold text-sky-700">
                {student.name?.charAt(0)?.toUpperCase() || "?"}
              </div>
            )}
            <div>
              <CardTitle>{student.name}</CardTitle>
              <p className="text-sm text-slate-500">{student.email}</p>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 text-sm text-slate-700">
            <p><span className="font-medium">Department:</span> {student.department}</p>
            <p><span className="font-medium">Age:</span> {student.age}</p>
            <p><span className="font-medium">Role:</span> {student.role}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default Profile;
