import React, { useEffect, useState } from "react";

import { IoIosEye } from "react-icons/io";
import { useHistory, useLocation } from "react-router-dom";
import { Dimmer, Loader, Menu, Segment, Table } from "semantic-ui-react";
import api from "../../api";
import { authAxios } from "../../config/axios-config";
import useAxios from "../../lib/use-axios";
import orderEmtystat from "../../../src/assets/pic/order-emty-stat.svg";
import { content } from "../../localization/content";
import routes from "../../routes";
import Paginationapp from "../common/pagination/pagination-app";
import Status from "../common/status/status";
import ThreeSearchInput from "../orders-components/three-search-input";
import { useLanguage } from "../../context/language-context";

const SearchOrdersTable = ({ setSizes }) => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const history = useHistory();
  const [data, setData] = useState();
  const [pagination, SetPagination] = useState(0);
  const { search } = useLocation();

  const { run, isLoading, isError, error } = useAxios([]);
  useEffect(() => {
    if (search) {
      run(
        authAxios
          .get(`${api.Dashboard.order.getsearchOrders}${search}`)
          .then((res) => {
            SetPagination(res?.data?.pagination);
            setData(res?.data);
          })
      );
    }
  }, [data?.data?.length, run, search]);

  return (
    <div className="relative animate-in">
      <Dimmer
        className="dark:bg-darkMood-backgroundBlack"
        active={isLoading}
        inverted
      >
        <Loader active />
      </Dimmer>
      <div className="pb-8 flex justify-start flex-wrap ">
        {/* search */}
        <div>{/* <ThreeSearchInput /> */}</div>
        {/*filter and sort  */}
        <div>
          <ThreeSearchInput />
        </div>
      </div>
      {data?.data?.length === 0 ? (
        <div className="my-16">
          <img
            className="mx-auto mt-8"
            src={orderEmtystat}
            alt="containeremtystat"
          />
          <p className="text-center py-8 font-normal text-3xl text-bordercontaner">
            {lang === "en" ? "Ops, No orders " : "  عذرًا ، لا توجد طلبات"}
          </p>
        </div>
      ) : (
        <div>
          <p className=" text-base font-normal text-textGray2 mx-1 flex">
            {langContent.Rating.Showing}
            <p className="px-1">{data?.data?.length}</p>
            {langContent.Rating.of}
            <p className="px-1">{data?.pagination?.totalItems}</p>
            {langContent.Rating.items}
          </p>
          <Table
            className="rounded-xl border-none shadow-lg bg-white  dark:bg-darkMood-whitBlack "
            singleLine
          >
            <Table.Header className="hidden md:contents">
              <Table.Row>
                <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ltr:rounded-tl-xl rtl:rounded-tr-xl ">
                  {langContent.orders.orderID}
                </Table.HeaderCell>
                <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ">
                  {langContent.orders.requestDate}
                </Table.HeaderCell>
                <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ">
                  {langContent.orders.name}
                </Table.HeaderCell>
                <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ">
                  {langContent.orders.phone}
                </Table.HeaderCell>
                <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ">
                  {langContent.orders.status}
                </Table.HeaderCell>
                <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ">
                  {langContent.orders.address}
                </Table.HeaderCell>
                <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ltr:rounded-tr-xl rtl:rounded-tl-xl">
                  {langContent.orders.actions}
                </Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {data?.data?.map((e) => (
                <Table.Row key={e?.id}>
                  <Table.Cell className="text-center text-textGray1 font-normal">
                    <div className="flex justify-between md:justify-center ">
                      <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4  rounded-xl md:hidden">
                        {langContent.orders.orderID}
                      </p>
                      <p className="p-4 md:p-0">{e?.id}</p>
                    </div>
                  </Table.Cell>
                  <Table.Cell className="text-center text-textGray1 font-normal">
                    <div className="flex justify-between md:justify-center">
                      <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4  rounded-xl md:hidden">
                        {langContent.orders.requestDate}
                      </p>
                      <p className="p-4 md:p-0">
                        {new Date(e?.createdAt).toLocaleDateString("en-GB")}
                      </p>
                    </div>
                  </Table.Cell>
                  <Table.Cell className="text-center text-textGray1 font-normal">
                    <div className="flex justify-between md:justify-center">
                      <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4  rounded-xl md:hidden">
                        {langContent.orders.name}
                      </p>
                      <p className="p-4 md:p-0">{e?.user?.name}</p>
                    </div>
                  </Table.Cell>
                  <Table.Cell className="text-center text-textGray1 font-normal">
                    <div className="flex justify-between md:justify-center">
                      <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4  rounded-xl md:hidden">
                        {langContent.orders.phone}
                      </p>
                      <p className="p-4 md:p-0">
                        <p dir="ltr" className="p-4 md:p-0">
                          {e?.user?.phoneNumber}
                        </p>
                      </p>
                    </div>
                  </Table.Cell>
                  <Table.Cell className="text-center text-textGray1 font-normal">
                    <div className="flex justify-between md:justify-center">
                      <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4 rounded-xl md:hidden">
                        {langContent.orders.status}
                      </p>
                      <p className="p-4 md:p-0">
                        <Status statusOrder={e?.status} />
                      </p>
                    </div>
                  </Table.Cell>
                  <Table.Cell className="text-center text-textGray1 font-normal">
                    <div className="flex justify-between md:justify-center">
                      <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4 rounded-xl md:hidden">
                        {langContent.orders.address}
                      </p>
                      <p className="p-4 md:p-0">{e?.address?.area?.name}</p>
                    </div>
                  </Table.Cell>
                  <Table.Cell className="text-center text-textGray1 font-normal ">
                    <div className="flex justify-between md:justify-center">
                      <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4 rounded-xl md:hidden">
                        {langContent.orders.actions}
                      </p>
                      <p className="p-4 md:p-0">
                        <div className="flex justify-center gap-x-4">
                          <button
                            onClick={() =>
                              history.push(
                                routes.Dashboard.orders.viewSearchOrders(e?.id)
                              )
                            }
                            className="bg-subgreen text-maincolor text-sm font-normal flex gap-2 px-4 py-1.5 rounded-xl cursor-pointer "
                          >
                            <IoIosEye size={16} />
                            <p>{langContent.orders.viewOrders}</p>
                          </button>
                        </div>
                      </p>
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
            <Table.Footer className="edit_footer">
              <Table.HeaderCell floated="right" colSpan="7">
                <Menu
                  className="bg-transparent border-none shadow-none pb-4"
                  floated="right"
                >
                  <div className=" edit_for_Pagination">
                    <Paginationapp totalPages={pagination?.totalPages} />
                  </div>
                </Menu>
              </Table.HeaderCell>
            </Table.Footer>
          </Table>
        </div>
      )}
    </div>
  );
};

export default SearchOrdersTable;
