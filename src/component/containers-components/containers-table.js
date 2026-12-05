import React, { useEffect, useState } from "react";

import { BsPencil, BsTrash } from "react-icons/bs";
import { useHistory } from "react-router-dom";
import { Dimmer, Loader, Segment, Table } from "semantic-ui-react";
import api from "../../api";
import { authAxios } from "../../config/axios-config";
import useAxios from "../../lib/use-axios";
import containeremtystat from "../../../src/assets/pic/container-emty-stat.svg";
import { content } from "../../localization/content";
import routes from "../../routes";
import { useLanguage } from "../../context/language-context";

const Containerstable = ({ setSizes }) => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const history = useHistory();
  const [data, setData] = useState();

  const transletContainerSiz = (size) => {
    if (size === "TINY") {
      return lang === "en" ? "6 yards " : " ٦ ياردة ";
    }
    if (size === "SMALL") {
      return lang === "en" ? "10~12 yards " : " ١٠~١٢ ياردة ";
    }
    if (size === "MEDIUM") {
      return lang === "en" ? "20 yards " : " ٢٠ ياردة ";
    }
    if (size === "LARGE") {
      return lang === "en" ? "30 yards " : " ٣٠ ياردة  ";
    }
  };

  const { run, isLoading, isError, error } = useAxios([]);
  useEffect(() => {
    run(
      authAxios.get(api.Dashboard.allContaner).then((res) => {
        setData(res?.data);
        const sizes = [];
        data?.data.forEach((container) => {
          sizes.push(container.size);
        });
        setSizes(sizes);
      })
    );
  }, [data?.data?.length, run]);
  return (
    <div className="max-w-7xl mx-auto animate-in relative ">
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
            src={containeremtystat}
            alt="containeremtystat"
          />
          <p className="text-center py-8 font-normal text-3xl text-bordercontaner">
            {langContent.containers?.youavent}
          </p>
        </div>
      ) : (
        <Table
          className="rounded-xl border-none shadow-lg bg-white dark:bg-darkMood-whitBlack "
          singleLine
        >
          <Table.Header className="hidden md:contents">
            <Table.Row>
              <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ltr:rounded-tl-xl rtl:rounded-tr-xl ">
                {langContent.containers.series}
              </Table.HeaderCell>
              <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ">
                {langContent.containers.created}
              </Table.HeaderCell>
              <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ">
                {langContent.containers.sizeInYards}
              </Table.HeaderCell>
              <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ">
                {langContent.containers.SizeInCm}
              </Table.HeaderCell>
              <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ">
                {langContent.containers.capacity}
              </Table.HeaderCell>
              <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ">
                {langContent.containers.numbers}
              </Table.HeaderCell>
              <Table.HeaderCell className="bg-header text-textGray1 font-normal text-center border-none ltr:rounded-tr-xl rtl:rounded-tl-xl">
                {langContent.containers.actions}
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
                    <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4  rounded-xl md:hidden">
                      {langContent.containers.created}
                    </p>
                    <p className="p-4 md:p-0">
                      {new Date(e?.createdAt).toLocaleDateString("en-GB")}
                    </p>
                  </div>
                </Table.Cell>
                <Table.Cell className="text-center text-textGray1 font-normal">
                  <div className="flex justify-between md:justify-center">
                    <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4  rounded-xl md:hidden">
                      {langContent.containers.sizeInYards}
                    </p>
                    <p className="p-4 md:p-0">
                      {transletContainerSiz(e?.size)}
                    </p>
                  </div>
                </Table.Cell>
                <Table.Cell className="text-center text-textGray1 font-normal">
                  <div className="flex justify-between md:justify-center">
                    <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4 rounded-xl md:hidden overflow-clip ">
                      {langContent.containers.SizeInCm}
                    </p>
                    <p className="p-4 md:p-0">
                      {e?.size_long}*{e?.size_tall}*{e?.size_wide}
                    </p>
                  </div>
                </Table.Cell>
                <Table.Cell className="text-center text-textGray1 font-normal">
                  <div className="flex justify-between md:justify-center">
                    <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4 rounded-xl md:hidden">
                      {langContent.containers.capacity}
                    </p>
                    <p className="p-4 md:p-0">
                      {e?.capacity_min}kg - {e?.capacity_max}kg
                    </p>
                  </div>
                </Table.Cell>
                <Table.Cell className="text-center text-textGray1 font-normal">
                  <div className="flex justify-between md:justify-center">
                    <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4 rounded-xl md:hidden">
                      {langContent.containers.numbers}
                    </p>
                    <p className="p-4 md:p-0">{e?.availabile_amount}</p>
                  </div>
                </Table.Cell>
                <Table.Cell className="text-center text-textGray1 font-normal ">
                  <div className="flex justify-between md:justify-center">
                    <p className="bg-header text-textGray1 font-normal text-center w-32 pt-4 rounded-xl md:hidden">
                      {langContent.containers.actions}
                    </p>
                    <p className="p-4 md:p-0">
                      <div className="flex justify-center gap-x-4">
                        <button
                          onClick={() =>
                            history.push(
                              routes.Dashboard.containers.edit(e?.id)
                            )
                          }
                          className="bg-subgreen text-maincolor text-sm font-normal flex gap-2 px-8 py-1.5 rounded-xl cursor-pointer "
                        >
                          <BsPencil size={16} />
                          <p>{langContent.containers.edit}</p>
                        </button>
                      </div>
                    </p>
                  </div>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
          <Table.Row>
            <Table.Cell className="py-32"></Table.Cell>
            <Table.Cell></Table.Cell>
            <Table.Cell></Table.Cell>
            <Table.Cell></Table.Cell>
            <Table.Cell></Table.Cell>
            <Table.Cell></Table.Cell>
            <Table.Cell></Table.Cell>
          </Table.Row>
        </Table>
      )}
    </div>
  );
};

export default Containerstable;
