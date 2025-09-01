// app/searchpage/page.tsx
import { Suspense } from 'react';
import SearchResult from '../components/SearchResult';


const SearchPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchResult />
    </Suspense>
  );
};

export default SearchPage;