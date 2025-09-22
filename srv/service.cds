using {sap.capire.bookshop as my} from '../db/schema';

type Product @cds.persistence.skip{
    ID : Integer;
    Name: String
}

service myService {
    entity Category as projection on my.Category;

    action getdata() returns String;
}