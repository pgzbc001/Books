namespace BookService;

entity Books {
  key ID : Integer;
  Title : String;
  Author : String;
  Stock : Integer;
}

entity Remarks {
  key ID : Integer;
  book: Association to Books;
  content : String not null;
}