import React from "react";
import { Pagination } from "semantic-ui-react";
import useFilter from "../../../lib/use-filter";

const Paginationapp = ({ totalPages }) => {
  const [page, setPage] = useFilter("page", "1");
  const [perpage, setPerPage] = useFilter("perPage", "25");
  return (
    <Pagination
      className="mt-2 "
      defaultActivePage={1}
      ellipsisItem={null}
      firstItem={null}
      lastItem={null}
      secondary
      totalPages={totalPages}
      onPageChange={(e, data) => setPage(data?.activePage)}
    />
  );
};

export default Paginationapp;
