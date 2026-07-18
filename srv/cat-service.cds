service CatalogService {
  entity Books { 
    key ID:Integer; title:String; author:String; price: array of String(50);
  }
} 
