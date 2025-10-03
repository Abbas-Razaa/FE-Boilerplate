import React, { useState } from "react";
import Overviews from "../../components/dashboard/overviews";
import MonthlyExpenses from "../../components/dashboard/monthlyExpenses";
import BalanceChart from "../../components/dashboard/balanceChart";
import MontlyBudget from "../../components/dashboard/montlyBudget";
import DoubleBarChart from "../../components/dashboard/doubleBarChart";
import CreditScore from "../../components/dashboard/creditScore";
import SavingGoal from "../../components/dashboard/savingGoal";
import { userGetRole } from "../../services/hooks";
import ActivityBox from "../../components/dashboard/activityBox";

const Home = () => {
  const [accountSum, setAccountSum] = useState(0);
  const role = userGetRole();
  return (
    <div className="h-[76vh] overflow-auto">
      <Overviews />
      <div className="grid lg:grid-cols-3 mt-4 gap-4">
        <div className="lg:col-span-2">
          <BalanceChart accountSum={accountSum} />
        </div>
        <div>
          {role !== "admin" ? (
            <MonthlyExpenses accountSum={accountSum} />
          ) : (
            <ActivityBox />
          )}
        </div>
      </div>
      {role !== "admin" && (
        <>
          <div className="grid lg:grid-cols-3 mt-4 gap-4">
            <div>
              <MontlyBudget accountSum={accountSum} />
            </div>
            <div className="lg:col-span-2">
              <DoubleBarChart />
            </div>
          </div>
          <div className="grid lg:grid-cols-3 mt-4 gap-4">
            <div className="lg:col-span-2">
              <CreditScore />
            </div>
            <div>
              <SavingGoal />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Home;
