import React, { useEffect, useState } from "react";

import { useHistory, useLocation } from "react-router-dom";
import { Dimmer, Loader, Menu, Segment, Table } from "semantic-ui-react";
import api from "../../../api";
import { authAxios } from "../../../config/axios-config";
import useAxios from "../../../lib/use-axios";
import paymentemtystat from "../../../../src/assets/pic/payment-emty-stat.svg";
import { content } from "../../../localization/content";
import Paginationapp from "../../../component/common/pagination/pagination-app";
import { useLanguage } from "../../../context/language-context";

const PaymentTable = ({ setSizes }) => {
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
        authAxios.get(`${api.Dashboard.wallet}${search}`).then((res) => {
          SetPagination(res?.data?.pagination);
          setData(res?.data);
        })
      );
    }
  }, [data?.data?.length, run, search]);

  return (
    <div className="relative">
      <Dimmer
        className="dark:bg-darkMood-backgroundBlack"
        active={isLoading}
        inverted
      >
        <Loader active />
      </Dimmer>
      {data?.data?.length === 0 ? (
        <div className="my-16">
          <img
            className="mx-auto mt-8"
            src={paymentemtystat}
            alt="paymentemtystat"
          />
          <p className="text-center py-8 font-normal text-3xl text-bordercontaner">
            {lang === "en" ? "Ops, No payment " : "  عذرًا ، لا توجد مدفوعات"}
          </p>
        </div>
      ) : (
        <div>
          <div className="flex justify-end py-2 px-4">
            <div className="bg-maincolor w-fit h-auto rounded-2xl shadow shadow-maincolor flex py-2 ">
              <h1 className="px-4 py-2 text-white dark:text-darkMood-backgroundBlack text-lg  flex flex-col ">
                <p className="font-bold">
                  {langContent.payment.totalTransfers}
                </p>
                <p className="pt-2 px-3">
                  {data?.totalDepositsAmount}
                  <span className="text-white  px-1 ">
                    {/* {lang === "en" ? "S.R" : "ر.س"} */}
                  </span>
                </p>
              </h1>
              <p className="text-white dark:text-darkMood-backgroundBlack my-4 p-2 px-4 text-3xl ">
                {/* <FaDollarSign size={40} /> */}
                {lang === "en" ? "S.R" : "ر.س"}
              </p>
            </div>
          </div>
          <Table
            className="rounded-xl border-none shadow-lg bg-white  dark:bg-darkMood-whitBlack"
            singleLine
          >
            <Table.Header className="hidden md:contents">
              <Table.Row>
                <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ltr:rounded-tl-xl rtl:rounded-tr-xl ">
                  {langContent.containers.series}
                </Table.HeaderCell>
                <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ">
                  {langContent.payment.amount}
                </Table.HeaderCell>
                <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ltr:rounded-tr-xl rtl:rounded-tl-xl">
                  {langContent.payment.transferDate}
                </Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {data?.data?.map((e, count = 1) => (
                <Table.Row key={e?.id}>
                  <Table.Cell className="text-center text-textGray1 font-normal">
                    <div className="flex justify-between md:justify-center ">
                      <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4  rounded-xl md:hidden">
                        {langContent.containers.series}
                      </p>
                      <p className="p-4 md:p-0">{++count}</p>
                    </div>
                  </Table.Cell>
                  <Table.Cell className="text-center text-textGray1 font-normal">
                    <div className="flex justify-between md:justify-center">
                      <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4 rounded-xl md:hidden">
                        {langContent.payment.amount}
                      </p>
                      <p className="p-4 md:p-0 flex ">
                        <p>{e?.depositedAmount}</p>
                        <p className="text-maincolor px-1">
                          {lang === "en" ? "S.R" : "ر.س"}
                        </p>
                      </p>
                    </div>
                  </Table.Cell>
                  <Table.Cell className="text-center text-textGray1 font-normal ">
                    <div className="flex justify-between md:justify-center">
                      <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4 rounded-xl md:hidden">
                        {langContent.payment.transferDate}
                      </p>
                      <p className="p-4 md:p-0">
                        {new Date(e?.createdAt).toLocaleDateString("en-GB")}
                        <p className="text-maincolor px-1"></p>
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

export default PaymentTable;
