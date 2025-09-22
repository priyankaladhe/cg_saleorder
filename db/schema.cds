using {
    managed,
    cuid
} from '@sap/cds/common';

// using { BookName } from 'sap.capire.bookshop.types';

// aspect entity : managed { key ID: Integer }

namespace sap.capire.bookshop;

entity Category : cuid, managed {
    name        : String(100);
    description : String;
}