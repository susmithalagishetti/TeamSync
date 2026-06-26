import {
  useEffect,
  useState,
} from "react";
import API from "../services/api";

function ActivityFeed() {
  const [activities, setActivities] =
    useState([]);

  useEffect(() => {
    fetchActivities();

    const interval =
      setInterval(() => {
        fetchActivities();
      }, 10000);

    return () =>
      clearInterval(interval);
  }, []);

  const fetchActivities =
    async () => {
      try {
        const res =
          await API.get(
            "/activity"
          );

        setActivities(
          res.data
        );
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <div className="card">
      <h3>
        📈 Activity Feed
      </h3>

      {activities.length === 0 ? (
        <p
          style={{
            color: "#64748b",
          }}
        >
          No recent activity.
        </p>
      ) : (
        activities.map(
          (activity) => (
            <div
              key={activity._id}
              style={{
                padding: "12px 0",
                borderBottom:
                  "1px solid #eee",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems:
                    "center",
                }}
              >
                <strong
                  style={{
                    color:
                      "#2563eb",
                  }}
                >
                  🟢{" "}
                  {activity.user}
                </strong>

                <small
                  style={{
                    color:
                      "#64748b",
                  }}
                >
                  {new Date(
                    activity.createdAt
                  ).toLocaleString()}
                </small>
              </div>

              <p
                style={{
                  marginTop:
                    "6px",
                  color:
                    "#374151",
                }}
              >
                {activity.action}
              </p>
            </div>
          )
        )
      )}
    </div>
  );
}

export default ActivityFeed;