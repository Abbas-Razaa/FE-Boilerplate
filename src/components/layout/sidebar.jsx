import React from "react";

const menu = [
  {
    id: 0,
    label: "Main Menu",
    type: "label",
    role: "admin",
  },
  {
    id: 1,
    label: "Main Menu",
    type: "label",
    role: "user",
    subscription: [],
  },
  {
    id: 2,
    icon: null,
    label: "Dashboard",
    link: "/dashboard",
    type: "route",
    role: "user",
    subscription: [],
  },
  {
    id: 3,
    icon: null,
    label: "Debit/Crebit",
    link: "/dashboard/debit-credit",
    type: "route",
    role: "user",
    subscription: [],
    permissions: {},
    childrens: [
      {
        id: 4,
        label: "Schedule debit/credit",
        link: "/dashboard/schedule-debit-credit",
        type: "route",
        subscription: [],
      },
    ],
  },
  {
    id: 4,
    icon: null,
    label: "Goals",
    link: "/dashboard/goals",
    type: "route",
    role: "user",
    subscription: [],
    permissions: {},
  },
  {
    id: 5,
    icon: null,
    label: "Monthly Expenses",
    link: "/dashboard/monthly-expenses",
    type: "route",
    role: "user",
    subscription: [],
  },
  {
    id: 6,
    icon: null,
    label: "Zero Based Budget",
    link: "/dashboard/zero-based-budget",
    type: "route",
    role: "user",
    subscription: [],
  },
  {
    id: 7,
    label: "Other Menu",
    type: "label",
    role: "user",
    subscription: [],
  },
  {
    id: 8,
    icon: null,
    label: "Analytics & Reports",
    link: "/dashboard/analytics",
    type: "route",
    role: "user",
    subscription: [],
    permissions: {},
  },
  {
    id: 9,
    icon: null,
    label: "Team",
    link: "/dashboard/team-management",
    type: "route",
    role: "user",
    subscription: [],
    permissions: {},
  },
  {
    id: 10,
    icon: null,
    label: "Category",
    link: "/dashboard/category-management",
    type: "route",
    role: "user",
    subscription: [],
    permissions: {},
  },
  {
    id: 11,
    icon: null,
    label: "Subscription",
    link: "/dashboard/subscription",
    type: "route",
    role: "user",
    subscription: [],
    permissions: {},
  },
  {
    id: 12,
    icon: null,
    label: "Support",
    link: "/dashboard/support",
    type: "route",
    role: "user",
    subscription: [],
  },
  {
    id: 13,
    icon: null,
    label: "Setting",
    link: "/dashboard/setting",
    type: "route",
    role: "user",
    subscription: [],
  },
  {
    id: 14,
    icon: null,
    label: "Dashboard",
    link: "/dashboard",
    type: "route",
    role: "admin",
  },
  {
    id: 15,
    icon: null,
    label: "User",
    link: "/dashboard/users",
    type: "route",
    role: "admin",
  },
  {
    id: 16,
    icon: null,
    label: "Ticket Management",
    link: "/dashboard/admin-support",
    type: "route",
    role: "admin",
  },
  {
    id: 17,
    icon: null,
    label: "Subscriptions",
    link: "/dashboard/subscription-plans",
    type: "route",
    role: "admin",
  },
  {
    id: 18,
    icon: null,
    label: "Profile Setting",
    link: "/dashboard/profile-setting",
    type: "route",
    role: "admin",
  },
  {
    id: 19,
    icon: null,
    label: "Website Setting",
    link: "/dashboard/website-setting",
    type: "route",
    role: "admin",
  },
];

const Sidebar = ({ opened, toggle }) => {
  const user = {};
  const role = user?.role;
  const isTeamMember = user?.isTeamMember;
  const rawSubscriptionType = null;
  const normalizeSubscriptionType = (type) => null;
  const subscriptionType = normalizeSubscriptionType(rawSubscriptionType);
  const [logoUrl] = React.useState(null);
  const websiteSettings = {};
  React.useEffect(() => {}, [websiteSettings]);
  const pathname = "";

  return (
    <div className="">
      <div className="">
        <button />
        <div>
          <a href="/dashboard">
            {logoUrl ? (
              <img src={logoUrl} alt="Dashboard Logo" width={220} />
            ) : (
              <img src="" alt="Default Dashboard Logo" width={220} />
            )}
          </a>
        </div>
        <div>
          {menu
            ?.filter((item) => {
              if (role === "admin" && role === item.role) return true;
              if (role === "user" && role === item.role) {
                if (isTeamMember) {
                  if (!item.permissions) return true;
                  return Object.entries(item.permissions).every(
                    ([key, value]) => {
                      return user?.permission?.[key] === value;
                    }
                  );
                }
                const isIncluded = item?.subscription?.includes(subscriptionType);
                return isIncluded;
              }
              return false;
            })
            ?.map((item, i) => {
              if (item?.type === "label") {
                return (
                  <p key={i}>{item?.label}</p>
                );
              } else {
                if (item?.childrens) {
                  return (
                    <div key={i}>
                      <div>
                        <a href={item?.link}>
                          <span>{item?.icon}</span>
                          {item?.label}
                        </a>
                      </div>
                      <div>
                        {item?.childrens?.map((elem, j) => (
                          <a key={j} href={elem?.link}>
                            <p key={j}>
                              <span></span>
                              {elem.label}
                            </p>
                          </a>
                        ))}
                      </div>
                    </div>
                  );
                } else {
                  return (
                    <a key={i} href={item?.link}>
                      <span>{item?.icon}</span>
                      {item?.label}
                    </a>
                  );
                }
              }
            })}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
