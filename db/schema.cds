namespace BookService;

entity Books {
  key ID : Integer;
  Title  : String;
  Author : String;
  Stock  : Integer;
  Price  : array of String(50);
}

entity Remarks {
  key ID : Integer;
  book: Association to Books;
  content : String not null;
}