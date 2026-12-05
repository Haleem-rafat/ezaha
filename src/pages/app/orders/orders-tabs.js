import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { Tab } from "semantic-ui-react";
import ActiveOrderTable from "../../../component/orders-components/active-order-table";
import HistoryOrderTable from "../../../component/orders-components/history-order-table";
import PendingOrderTable from "../../../component/orders-components/pending-order-table";
import PickupsOrderTable from "../../../component/orders-components/pickups-order-table";
import SearchOrdersTable from "../../../component/orders-components/search-orders-table";
import TodayOrderTable from "../../../component/orders-components/today-order-table";
import { useLanguage } from "../../../context/language-context";
import useTab from "../../../hooks/use-tab";
import { content } from "../../../localization/content";
import routes from "../../../routes";

const Ordertabs = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const { pathname } = useLocation();

  const panes = [
    {
      menuItem: `${langContent.orders.searchOrders}`,
      route: routes.Dashboard.orders.searchOrders,
      render: () => (
        <div>
          <Tab.Pane className="border-none w-full h-full bg-backgroundGray dark:bg-darkMood-backgroundBlack animate-in">
            <SearchOrdersTable />
          </Tab.Pane>
        </div>
      ),
    },
    {
      menuItem: `${langContent.orders.today}`,
      route: routes.Dashboard.orders.today,
      render: () => (
        <div>
          <Tab.Pane className="border-none w-full h-full bg-backgroundGray dark:bg-darkMood-backgroundBlack animate-in">
            <TodayOrderTable />
          </Tab.Pane>
        </div>
      ),
    },
    {
      menuItem: `${langContent.orders.active}`,
      route: routes.Dashboard.orders.active,
      render: () => (
        <div>
          <Tab.Pane className="border-none w-full h-full bg-backgroundGray dark:bg-darkMood-backgroundBlack animate-in">
            <ActiveOrderTable />
          </Tab.Pane>
        </div>
      ),
    },
    {
      menuItem: `${langContent.orders.pending}`,
      route: routes.Dashboard.orders.pending,
      render: () => (
        <div>
          <Tab.Pane className="border-none w-full h-full bg-backgroundGray dark:bg-darkMood-backgroundBlack animate-in">
            <PendingOrderTable />
          </Tab.Pane>
        </div>
      ),
    },
    {
      menuItem: `${langContent.orders.history}`,
      route: routes.Dashboard.orders.history,
      render: () => (
        <div>
          <Tab.Pane className="border-none w-full h-full bg-backgroundGray dark:bg-darkMood-backgroundBlack animate-in">
            <HistoryOrderTable />
          </Tab.Pane>
        </div>
      ),
    },
    {
      menuItem: `${langContent.orders.pickup}`,
      route: routes.Dashboard.orders.pickup,
      render: () => (
        <div>
          <Tab.Pane className="border-none w-full h-full bg-backgroundGray  dark:bg-darkMood-backgroundBlack animate-in">
            <PickupsOrderTable />
          </Tab.Pane>
        </div>
      ),
    },
  ];
  const { activeIndex, onTabChange } = useTab({ panes });

  return (
    <div className="">
      <div className="mx-auto h-auto  max-w-7xl  px-4  edit-For-order-tabs dark:bg-darkMood-backgroundBlack animate-in ">
        <Tab
          menu={{
            secondary: true,
            pointing: true,
            className: "flex flex-wrap",
          }}
          activeIndex={activeIndex}
          onTabChange={onTabChange}
          panes={panes}
        />
      </div>
    </div>
  );
};

export default Ordertabs;
