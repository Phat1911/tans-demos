import Deduplication from "./Deduplication"
import FetchFormMultipleEndpoint from "./FetchFormMultipleEndpoint"
import MutateData from "./MutateData"
import Pagination from "./Pagination"
import RefetchInterval from "./RefetchInterval"
import StaleTime from "./StaleTime"
import WithTanstackQuery from "./WithTanstackQuery"

const App = () => {
  return (
    <div>
      {/* <WithTanstackQuery /> */}
      {/* <Deduplication /> */}
      {/* <StaleTime /> */}
      {/* <RefetchInterval /> */}
      {/* <FetchFormMultipleEndpoint /> */}
      {/* <MutateData /> */}
      <Pagination />
    </div>
  )
}

export default App