import type { ModelSizeConfidence, ModelSizeId } from './model-size-rules';

export interface ModelSizeRow {
  make: string;
  model: string;
  yearFrom: number;
  yearTo: number;
  sizeId: ModelSizeId;
  source: string;
  confidence: ModelSizeConfidence;
  note: string;
}

/** Built from NHTSA passenger models, 1990-2027, and model-size-rules.ts. */
export const MODEL_SIZE_ROWS: readonly ModelSizeRow[] = [
  {
    "make": "Acura",
    "model": "ADX",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Acura",
    "model": "CL",
    "yearFrom": 1990,
    "yearTo": 1999,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "CL",
    "yearFrom": 2001,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "ILX",
    "yearFrom": 2013,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "Integra",
    "yearFrom": 1990,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "Integra",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "Legend",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "MDX",
    "yearFrom": 2001,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Acura",
    "model": "NSX",
    "yearFrom": 1990,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "NSX",
    "yearFrom": 2016,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "RDX",
    "yearFrom": 2007,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Acura",
    "model": "RL",
    "yearFrom": 1990,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "RLX",
    "yearFrom": 2014,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "RSX",
    "yearFrom": 2002,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "SLX",
    "yearFrom": 1996,
    "yearTo": 1999,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Acura",
    "model": "TL",
    "yearFrom": 1990,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "TLX",
    "yearFrom": 2015,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "TSX",
    "yearFrom": 2004,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "Vigor",
    "yearFrom": 1992,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Acura",
    "model": "ZDX",
    "yearFrom": 2010,
    "yearTo": 2013,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Acura",
    "model": "ZDX",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Alfa Romeo",
    "model": "164",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Alfa Romeo",
    "model": "4C",
    "yearFrom": 2014,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Alfa Romeo",
    "model": "8C Competizione Spider",
    "yearFrom": 2000,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Alfa Romeo",
    "model": "Giulia (952)",
    "yearFrom": 2016,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Alfa Romeo",
    "model": "Milano",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Alfa Romeo",
    "model": "Spider",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Alfa Romeo",
    "model": "Stelvio",
    "yearFrom": 2018,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Alfa Romeo",
    "model": "Tonale",
    "yearFrom": 2024,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Alfa Romeo",
    "model": "Tonale",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "100",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "200",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "80",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "90",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A3",
    "yearFrom": 2006,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A3",
    "yearFrom": 2015,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A3",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A4",
    "yearFrom": 1996,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A4",
    "yearFrom": 2002,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "A4",
    "yearFrom": 2006,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A4 allroad",
    "yearFrom": 2013,
    "yearTo": 2025,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "A5",
    "yearFrom": 2008,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Audi",
    "model": "A6",
    "yearFrom": 1995,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A6",
    "yearFrom": 2002,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "A6",
    "yearFrom": 2006,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A6 allroad",
    "yearFrom": 2020,
    "yearTo": 2026,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A7",
    "yearFrom": 2012,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A7 e",
    "yearFrom": 2021,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A8",
    "yearFrom": 1997,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A8",
    "yearFrom": 2002,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "A8",
    "yearFrom": 2006,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A8 e",
    "yearFrom": 2020,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A8 L",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "A8 L e",
    "yearFrom": 2021,
    "yearTo": 2021,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "allroad",
    "yearFrom": 2001,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Audi",
    "model": "Cabriolet",
    "yearFrom": 1992,
    "yearTo": 1998,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "Coupe",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "e-tron",
    "yearFrom": 2019,
    "yearTo": 2019,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "e-tron",
    "yearFrom": 2021,
    "yearTo": 2023,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "e-tron GT",
    "yearFrom": 2022,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "e-tron Sportback",
    "yearFrom": 2020,
    "yearTo": 2022,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "Q3",
    "yearFrom": 2015,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "Q4",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "Q5",
    "yearFrom": 2009,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "Q5 e",
    "yearFrom": 2020,
    "yearTo": 2021,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "Q5 e",
    "yearFrom": 2023,
    "yearTo": 2025,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "Q6",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "Q7",
    "yearFrom": 2007,
    "yearTo": 2015,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "Q7",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "Q8",
    "yearFrom": 2019,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "Q9",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "R8",
    "yearFrom": 2008,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Audi",
    "model": "R8",
    "yearFrom": 2014,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "R8",
    "yearFrom": 2020,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "RS 3",
    "yearFrom": 2017,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "RS 3",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "RS 4",
    "yearFrom": 2007,
    "yearTo": 2008,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "RS 5",
    "yearFrom": 2013,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "RS 5",
    "yearFrom": 2018,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "RS 5",
    "yearFrom": 2021,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "RS 6",
    "yearFrom": 2003,
    "yearTo": 2004,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "RS 6 Avant",
    "yearFrom": 2021,
    "yearTo": 2026,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "RS 7",
    "yearFrom": 2014,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "RS 7",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "RS e-tron GT",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "RS Q8",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "S e-tron GT",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "S3",
    "yearFrom": 2015,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "S3",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "S4",
    "yearFrom": 1992,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "S4",
    "yearFrom": 2000,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "S4",
    "yearFrom": 2004,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Audi",
    "model": "S4",
    "yearFrom": 2018,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "S5",
    "yearFrom": 2008,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Audi",
    "model": "S6",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "S6",
    "yearFrom": 2002,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Audi",
    "model": "S6",
    "yearFrom": 2007,
    "yearTo": 2011,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Audi",
    "model": "S6",
    "yearFrom": 2013,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "S6",
    "yearFrom": 2020,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "S6",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "S7",
    "yearFrom": 2013,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "S7",
    "yearFrom": 2020,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "S8",
    "yearFrom": 2001,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "S8",
    "yearFrom": 2007,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Audi",
    "model": "S8",
    "yearFrom": 2013,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "S8",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "SQ5",
    "yearFrom": 2014,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "SQ6",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "SQ7",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "SQ8",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "SQ9",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "TT",
    "yearFrom": 2000,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "TT",
    "yearFrom": 2002,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Audi",
    "model": "TT",
    "yearFrom": 2006,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "TT",
    "yearFrom": 2008,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Audi",
    "model": "TT RS",
    "yearFrom": 2013,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "TT RS",
    "yearFrom": 2018,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "TTS",
    "yearFrom": 2009,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Audi",
    "model": "V8",
    "yearFrom": 1991,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "128i",
    "yearFrom": 2008,
    "yearTo": 2010,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "128i",
    "yearFrom": 2011,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "135i",
    "yearFrom": 2008,
    "yearTo": 2010,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "135i",
    "yearFrom": 2011,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "1M",
    "yearFrom": 2011,
    "yearTo": 2011,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "228",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "228i",
    "yearFrom": 2014,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "228i",
    "yearFrom": 2020,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "230i",
    "yearFrom": 2017,
    "yearTo": 2026,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "318i",
    "yearFrom": 1990,
    "yearTo": 1998,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "318iC",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "318iS",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "318ti",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "318ti",
    "yearFrom": 1999,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "320i",
    "yearFrom": 2013,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "323i",
    "yearFrom": 1999,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "323iC",
    "yearFrom": 1998,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "323is",
    "yearFrom": 1998,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "325Ci",
    "yearFrom": 2000,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "325i",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "325i",
    "yearFrom": 2001,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "325iC",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "325iS",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "325ix",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "325xi",
    "yearFrom": 2002,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "328Ci",
    "yearFrom": 1999,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "328d",
    "yearFrom": 2014,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "328i",
    "yearFrom": 1996,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "328i",
    "yearFrom": 2007,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "328iC",
    "yearFrom": 1996,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "328iS",
    "yearFrom": 1996,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "328xi",
    "yearFrom": 2007,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "328xi",
    "yearFrom": 2008,
    "yearTo": 2008,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "330Ci",
    "yearFrom": 2001,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "330e",
    "yearFrom": 2016,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "330e",
    "yearFrom": 2021,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "330i",
    "yearFrom": 2001,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "330i",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "330xi",
    "yearFrom": 2002,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "335",
    "yearFrom": 2014,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "335d",
    "yearFrom": 2009,
    "yearTo": 2010,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "335d",
    "yearFrom": 2011,
    "yearTo": 2011,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "335i",
    "yearFrom": 2007,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "335is",
    "yearFrom": 2011,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "335xi",
    "yearFrom": 2007,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "335xi",
    "yearFrom": 2008,
    "yearTo": 2008,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "340i",
    "yearFrom": 2016,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "340i",
    "yearFrom": 2023,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "428i",
    "yearFrom": 2014,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "430i",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "435i",
    "yearFrom": 2014,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "440i",
    "yearFrom": 2017,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "525i",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "525i",
    "yearFrom": 2001,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "525iA",
    "yearFrom": 2003,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "525xi",
    "yearFrom": 2006,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "528i",
    "yearFrom": 1997,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "528i",
    "yearFrom": 2008,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "BMW",
    "model": "528xi",
    "yearFrom": 2008,
    "yearTo": 2008,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "528xi",
    "yearFrom": 2012,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "530e",
    "yearFrom": 2018,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "530i",
    "yearFrom": 1994,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "530i",
    "yearFrom": 2001,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "530i",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "530iA",
    "yearFrom": 2003,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "530xi",
    "yearFrom": 2006,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "535d",
    "yearFrom": 2014,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "535i",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "535i",
    "yearFrom": 2008,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "BMW",
    "model": "535xi",
    "yearFrom": 2008,
    "yearTo": 2008,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "540d",
    "yearFrom": 2018,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "540i",
    "yearFrom": 1994,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "540i",
    "yearFrom": 1997,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "540i",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "540iA",
    "yearFrom": 2003,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "545i",
    "yearFrom": 2004,
    "yearTo": 2004,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "545i",
    "yearFrom": 2005,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "550e",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "550i",
    "yearFrom": 2006,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "640i",
    "yearFrom": 2012,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "640xi",
    "yearFrom": 2018,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "645Ci",
    "yearFrom": 2004,
    "yearTo": 2004,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "645Ci",
    "yearFrom": 2005,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "645i",
    "yearFrom": 2004,
    "yearTo": 2004,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "650i",
    "yearFrom": 2006,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "650i",
    "yearFrom": 2012,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "650i, Alpina B6",
    "yearFrom": 2015,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "650i, B6",
    "yearFrom": 2017,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "650xi",
    "yearFrom": 2012,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "730i",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "735i",
    "yearFrom": 1990,
    "yearTo": 1992,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "735iL",
    "yearFrom": 1990,
    "yearTo": 1992,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "740",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "740e",
    "yearFrom": 2017,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "740i",
    "yearFrom": 1993,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "740i",
    "yearFrom": 1997,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "740i",
    "yearFrom": 2011,
    "yearTo": 2021,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "740i",
    "yearFrom": 2023,
    "yearTo": 2026,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "740iL",
    "yearFrom": 1993,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "740Li",
    "yearFrom": 2011,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "740Li",
    "yearFrom": 2022,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "745e",
    "yearFrom": 2020,
    "yearTo": 2021,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "745i",
    "yearFrom": 2002,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "745i",
    "yearFrom": 2004,
    "yearTo": 2004,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "745i",
    "yearFrom": 2005,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "745Le",
    "yearFrom": 2022,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "745Li",
    "yearFrom": 2002,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "745Li",
    "yearFrom": 2004,
    "yearTo": 2004,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "745Li",
    "yearFrom": 2005,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750e",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750i",
    "yearFrom": 2001,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750i",
    "yearFrom": 2006,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750i",
    "yearFrom": 2018,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750i, Alpina B7",
    "yearFrom": 2012,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750i, B7",
    "yearFrom": 2017,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750iL",
    "yearFrom": 1990,
    "yearTo": 1999,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750Li",
    "yearFrom": 2000,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750Li",
    "yearFrom": 2006,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750Li",
    "yearFrom": 2022,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750Li, Alpina B7",
    "yearFrom": 2012,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750Lxi",
    "yearFrom": 2010,
    "yearTo": 2011,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "BMW",
    "model": "750Lxi",
    "yearFrom": 2013,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750Lxi, Alpina B7",
    "yearFrom": 2012,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750xi",
    "yearFrom": 2010,
    "yearTo": 2011,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "BMW",
    "model": "750xi",
    "yearFrom": 2013,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "750xi, Alpina B7",
    "yearFrom": 2012,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "760i",
    "yearFrom": 2005,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "760i",
    "yearFrom": 2023,
    "yearTo": 2026,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "760Li",
    "yearFrom": 2003,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "760Li",
    "yearFrom": 2010,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "BMW",
    "model": "840Ci",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "840i",
    "yearFrom": 2020,
    "yearTo": 2026,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "850Ci",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "850CSi",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "850i",
    "yearFrom": 1991,
    "yearTo": 1992,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "850i",
    "yearFrom": 2019,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "ActiveE",
    "yearFrom": 2012,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "ActiveHybrid 3",
    "yearFrom": 2014,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "ActiveHybrid 5",
    "yearFrom": 2012,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "ActiveHybrid 5",
    "yearFrom": 2018,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "ActiveHybrid 7",
    "yearFrom": 2014,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "Alpina",
    "yearFrom": 2003,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "Alpina B8",
    "yearFrom": 2022,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "B7",
    "yearFrom": 2019,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "i3",
    "yearFrom": 2014,
    "yearTo": 2021,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "i3",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "i4",
    "yearFrom": 2022,
    "yearTo": 2026,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "i5",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "i7",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "i8",
    "yearFrom": 2014,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "i8",
    "yearFrom": 2019,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "iX",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "iX3",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "iX4",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "iX5",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "M2",
    "yearFrom": 2016,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M235",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M235i",
    "yearFrom": 2014,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M235i",
    "yearFrom": 2020,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M240i",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M3",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M3",
    "yearFrom": 1995,
    "yearTo": 1999,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M3",
    "yearFrom": 2001,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M3",
    "yearFrom": 2008,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M3",
    "yearFrom": 2015,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M3",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M340i",
    "yearFrom": 2020,
    "yearTo": 2026,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M350",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M3Ci",
    "yearFrom": 2001,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M4",
    "yearFrom": 2015,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M440i",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M5",
    "yearFrom": 1991,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M5",
    "yearFrom": 2000,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M5",
    "yearFrom": 2006,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M5",
    "yearFrom": 2013,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M5",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M550i",
    "yearFrom": 2018,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M6",
    "yearFrom": 2006,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M6",
    "yearFrom": 2012,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M760i",
    "yearFrom": 2017,
    "yearTo": 2021,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M760Li",
    "yearFrom": 2022,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M8",
    "yearFrom": 2020,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "M850i",
    "yearFrom": 2020,
    "yearTo": 2026,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "X1",
    "yearFrom": 2012,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "X1",
    "yearFrom": 2016,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "X2",
    "yearFrom": 2018,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "X3",
    "yearFrom": 2004,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "X4",
    "yearFrom": 2015,
    "yearTo": 2025,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "X5",
    "yearFrom": 2000,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "BMW",
    "model": "X6",
    "yearFrom": 2008,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "X7",
    "yearFrom": 2019,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "BMW",
    "model": "XM",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "BMW",
    "model": "Z3",
    "yearFrom": 1996,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "Z4",
    "yearFrom": 2003,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "Z4",
    "yearFrom": 2019,
    "yearTo": 2026,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "BMW",
    "model": "Z8",
    "yearFrom": 2001,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Allure",
    "yearFrom": 2005,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Cascada",
    "yearFrom": 2016,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Century",
    "yearFrom": 1990,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Coachbuilder",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Electra",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Enclave",
    "yearFrom": 2007,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-3-row",
    "confidence": "judgment",
    "note": "Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV."
  },
  {
    "make": "Buick",
    "model": "Encore",
    "yearFrom": 2013,
    "yearTo": 2022,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Buick",
    "model": "Encore GX",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Buick",
    "model": "Envision",
    "yearFrom": 2016,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Buick",
    "model": "Envista",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Buick",
    "model": "Incomplete",
    "yearFrom": 2001,
    "yearTo": 2001,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Buick",
    "model": "LaCrosse",
    "yearFrom": 2005,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "LeSabre",
    "yearFrom": 1990,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Lucerne",
    "yearFrom": 2006,
    "yearTo": 2011,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Park Avenue",
    "yearFrom": 1991,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Rainier",
    "yearFrom": 2004,
    "yearTo": 2007,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Buick",
    "model": "Reatta",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Regal",
    "yearFrom": 1990,
    "yearTo": 2004,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Regal",
    "yearFrom": 2011,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Regal TourX",
    "yearFrom": 2018,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Rendezvous",
    "yearFrom": 2001,
    "yearTo": 2007,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Buick",
    "model": "Riviera",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Riviera",
    "yearFrom": 1995,
    "yearTo": 1999,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Roadmaster",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Skyhawk",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Skylark",
    "yearFrom": 1990,
    "yearTo": 1998,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Buick",
    "model": "Terraza",
    "yearFrom": 2005,
    "yearTo": 2007,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Buick",
    "model": "Verano",
    "yearFrom": 2012,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "60 Special",
    "yearFrom": 1991,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "Allante",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "ATS",
    "yearFrom": 2013,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "Brougham",
    "yearFrom": 1990,
    "yearTo": 1992,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "Catera",
    "yearFrom": 1997,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "Celestiq",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "CT4",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "CT5",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "CT6",
    "yearFrom": 2016,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "CTS",
    "yearFrom": 2003,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "Deville",
    "yearFrom": 1990,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "DTS",
    "yearFrom": 2006,
    "yearTo": 2011,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "Eldorado",
    "yearFrom": 1990,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "ELR",
    "yearFrom": 2014,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "Escalade",
    "yearFrom": 1999,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Cadillac",
    "model": "Escalade ESV",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Cadillac",
    "model": "Escalade IQ",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Cadillac",
    "model": "Escalade IQL",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Cadillac",
    "model": "Fleetwood",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "Hearse",
    "yearFrom": 1997,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "Hearse",
    "yearFrom": 2010,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Cadillac",
    "model": "Limousine",
    "yearFrom": 1998,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "Limousine",
    "yearFrom": 2010,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Cadillac",
    "model": "Lyriq",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Cadillac",
    "model": "Optiq",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Cadillac",
    "model": "Seville",
    "yearFrom": 1990,
    "yearTo": 2004,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "SRX",
    "yearFrom": 2004,
    "yearTo": 2016,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Cadillac",
    "model": "STS",
    "yearFrom": 2005,
    "yearTo": 2011,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "Vistiq",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Cadillac",
    "model": "XLR",
    "yearFrom": 2003,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Cadillac",
    "model": "XT4",
    "yearFrom": 2019,
    "yearTo": 2025,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Cadillac",
    "model": "XT5",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Cadillac",
    "model": "XT6",
    "yearFrom": 2020,
    "yearTo": 2025,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Cadillac",
    "model": "XTS",
    "yearFrom": 2013,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "3 ton",
    "yearFrom": 2001,
    "yearTo": 2001,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "3 ton",
    "yearFrom": 2002,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "3 ton",
    "yearFrom": 2003,
    "yearTo": 2004,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Alero",
    "yearFrom": 1999,
    "yearTo": 1999,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Astro Van",
    "yearFrom": 1990,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Astro Van",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Astro Van",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Astro Van",
    "yearFrom": 1995,
    "yearTo": 1996,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Astro Van",
    "yearFrom": 1997,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Astro Van",
    "yearFrom": 1999,
    "yearTo": 1999,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Astro Van",
    "yearFrom": 2000,
    "yearTo": 2000,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Astro Van",
    "yearFrom": 2001,
    "yearTo": 2001,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Astro Van",
    "yearFrom": 2002,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Astro Van",
    "yearFrom": 2003,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Avalanche",
    "yearFrom": 2002,
    "yearTo": 2013,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Aveo",
    "yearFrom": 2004,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "B7",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Beretta",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Blazer",
    "yearFrom": 1990,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Chevrolet",
    "model": "Blazer",
    "yearFrom": 2019,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Bolt",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Bolt EUV",
    "yearFrom": 2022,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Bolt EV",
    "yearFrom": 2017,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "BrightDrop",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "C5",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "C6",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "C7",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Camaro",
    "yearFrom": 1990,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Camaro",
    "yearFrom": 2010,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Caprice",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Caprice Police Vehicle",
    "yearFrom": 2011,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Captiva Sport",
    "yearFrom": 2010,
    "yearTo": 2017,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Cavalier",
    "yearFrom": 1990,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Celebrity",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "City Express",
    "yearFrom": 2015,
    "yearTo": 2018,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Cobalt",
    "yearFrom": 2005,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Colorado",
    "yearFrom": 2004,
    "yearTo": 2012,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "Chevrolet",
    "model": "Colorado",
    "yearFrom": 2015,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "Chevrolet",
    "model": "Corsica",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Corvette",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Cruze",
    "yearFrom": 2010,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Cruze Limited",
    "yearFrom": 2016,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Epica",
    "yearFrom": 2004,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Equinox",
    "yearFrom": 2005,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Express",
    "yearFrom": 1997,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "judgment-van",
    "confidence": "judgment",
    "note": "Full-size van. No van class. Proposed Large/XL Truck."
  },
  {
    "make": "Chevrolet",
    "model": "G-Series",
    "yearFrom": 1990,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "G-Series",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "G-Series",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "G-Series",
    "yearFrom": 1995,
    "yearTo": 1996,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Geo Prizm",
    "yearFrom": 1998,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "GMT-400",
    "yearFrom": 1990,
    "yearTo": 2000,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Hearse/Limo",
    "yearFrom": 1995,
    "yearTo": 1995,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "HHR",
    "yearFrom": 2006,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Hi-Cube",
    "yearFrom": 1992,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Impala",
    "yearFrom": 2000,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Impala Limited",
    "yearFrom": 2014,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Kalos",
    "yearFrom": 2008,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Lumina",
    "yearFrom": 1990,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Lumina APV",
    "yearFrom": 1990,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Lumina APV",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Lumina APV",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Lumina APV",
    "yearFrom": 1995,
    "yearTo": 1996,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Malibu",
    "yearFrom": 1997,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Malibu Classic",
    "yearFrom": 2004,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Malibu Limited",
    "yearFrom": 2016,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Matiz",
    "yearFrom": 2004,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Matiz",
    "yearFrom": 2008,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Matiz",
    "yearFrom": 2012,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Metro",
    "yearFrom": 1998,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Monte Carlo",
    "yearFrom": 1995,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Chevrolet",
    "model": "Onix",
    "yearFrom": 2021,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Optra",
    "yearFrom": 2004,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Orlando",
    "yearFrom": 2009,
    "yearTo": 2015,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "P - Series",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "P6S",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "R Conventional",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "S-10 Blazer",
    "yearFrom": 1999,
    "yearTo": 2000,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "S-10 Pickup",
    "yearFrom": 1990,
    "yearTo": 2005,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "S6",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "S7",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Silverado",
    "yearFrom": 1999,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Silverado HD",
    "yearFrom": 2019,
    "yearTo": 2019,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Chevrolet",
    "model": "Silverado HD",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Chevrolet",
    "model": "Silverado LD",
    "yearFrom": 2019,
    "yearTo": 2019,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Silverado LTD",
    "yearFrom": 2022,
    "yearTo": 2022,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "Chevrolet",
    "model": "Sonic",
    "yearFrom": 2012,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Spark",
    "yearFrom": 2008,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Spark",
    "yearFrom": 2011,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "SS",
    "yearFrom": 2014,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "SSR",
    "yearFrom": 2003,
    "yearTo": 2006,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Suburban",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Chevrolet",
    "model": "Suburban HD",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Chevrolet",
    "model": "Tahoe",
    "yearFrom": 1995,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Chevrolet",
    "model": "Tracker",
    "yearFrom": 1995,
    "yearTo": 2004,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Tracker",
    "yearFrom": 2016,
    "yearTo": 2020,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Trailblazer",
    "yearFrom": 2002,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Trailblazer",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Traverse",
    "yearFrom": 2009,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-3-row",
    "confidence": "judgment",
    "note": "Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV."
  },
  {
    "make": "Chevrolet",
    "model": "Traverse Limited",
    "yearFrom": 2024,
    "yearTo": 2024,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "Trax",
    "yearFrom": 2013,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chevrolet",
    "model": "U100",
    "yearFrom": 2004,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chevrolet",
    "model": "Uplander",
    "yearFrom": 2005,
    "yearTo": 2009,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Chevrolet",
    "model": "V Conventional",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Chevrolet",
    "model": "Venture",
    "yearFrom": 1997,
    "yearTo": 2005,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Chevrolet",
    "model": "Volt",
    "yearFrom": 2011,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "200",
    "yearFrom": 2011,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "300",
    "yearFrom": 1999,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "300C",
    "yearFrom": 2005,
    "yearTo": 2011,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Aspen",
    "yearFrom": 2007,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chrysler",
    "model": "Cirrus",
    "yearFrom": 1995,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Cirrus",
    "yearFrom": 2006,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Concorde",
    "yearFrom": 1993,
    "yearTo": 2004,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Concorde/LHS",
    "yearFrom": 1995,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Crossfire",
    "yearFrom": 2004,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Daytona",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Dynasty",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Grand Caravan",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Chrysler",
    "model": "Grand Voyager",
    "yearFrom": 2000,
    "yearTo": 2000,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Chrysler",
    "model": "Imperial",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Intrepid",
    "yearFrom": 1993,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "LeBaron",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "LHS",
    "yearFrom": 1994,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "LHS",
    "yearFrom": 1999,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Neon",
    "yearFrom": 1995,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "New Yorker",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Pacifica",
    "yearFrom": 2004,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "year-override",
    "confidence": "rule-derived",
    "note": "First Pacifica was a crossover, not the later minivan."
  },
  {
    "make": "Chrysler",
    "model": "Pacifica",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "minivan",
    "source": "year-override",
    "confidence": "rule-derived",
    "note": "Minivan generation."
  },
  {
    "make": "Chrysler",
    "model": "Prowler",
    "yearFrom": 2001,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "PT Cruiser",
    "yearFrom": 2001,
    "yearTo": 2010,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Chrysler",
    "model": "SALON",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Sebring",
    "yearFrom": 1995,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Shadow",
    "yearFrom": 1991,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Stratus",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "TC",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Town and Country",
    "yearFrom": 1990,
    "yearTo": 2016,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Chrysler",
    "model": "Viper",
    "yearFrom": 1991,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Vision",
    "yearFrom": 1991,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Chrysler",
    "model": "Voyager",
    "yearFrom": 2000,
    "yearTo": 2003,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Chrysler",
    "model": "Voyager",
    "yearFrom": 2008,
    "yearTo": 2009,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Chrysler",
    "model": "Voyager",
    "yearFrom": 2020,
    "yearTo": 2026,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Dodge",
    "model": "Avenger",
    "yearFrom": 1995,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Avenger",
    "yearFrom": 2007,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Caliber",
    "yearFrom": 2006,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Caravan",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Dodge",
    "model": "Caravan",
    "yearFrom": 2002,
    "yearTo": 2002,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Dodge",
    "model": "Caravan",
    "yearFrom": 2004,
    "yearTo": 2004,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Dodge",
    "model": "Caravan/Grand Caravan",
    "yearFrom": 1995,
    "yearTo": 2001,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Caravan/Grand Caravan",
    "yearFrom": 2003,
    "yearTo": 2003,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Caravan/Grand Caravan",
    "yearFrom": 2005,
    "yearTo": 2008,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Challenger",
    "yearFrom": 2008,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Charger",
    "yearFrom": 2006,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Colt",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Colt",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Colt",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Colt",
    "yearFrom": 1994,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "D-Series",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "D-Series",
    "yearFrom": 1991,
    "yearTo": 1993,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Dodge",
    "model": "Dakota",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Dodge",
    "model": "Dakota",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Dakota",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Dodge",
    "model": "Dakota",
    "yearFrom": 1999,
    "yearTo": 1999,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Dakota",
    "yearFrom": 2000,
    "yearTo": 2000,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Dodge",
    "model": "Dakota",
    "yearFrom": 2001,
    "yearTo": 2002,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Dakota",
    "yearFrom": 2003,
    "yearTo": 2011,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Dodge",
    "model": "Dakota",
    "yearFrom": 2012,
    "yearTo": 2012,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Dart",
    "yearFrom": 2013,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Daytona",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Durango",
    "yearFrom": 1995,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Durango",
    "yearFrom": 2011,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Dynasty",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Grand Caravan",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Dodge",
    "model": "Grand Caravan",
    "yearFrom": 2002,
    "yearTo": 2002,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Dodge",
    "model": "Grand Caravan",
    "yearFrom": 2004,
    "yearTo": 2004,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Dodge",
    "model": "Grand Caravan",
    "yearFrom": 2009,
    "yearTo": 2023,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Dodge",
    "model": "Hornet",
    "yearFrom": 2023,
    "yearTo": 2025,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Intrepid",
    "yearFrom": 1993,
    "yearTo": 2004,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Journey",
    "yearFrom": 2009,
    "yearTo": 2010,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Journey",
    "yearFrom": 2011,
    "yearTo": 2011,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Dodge",
    "model": "Journey",
    "yearFrom": 2012,
    "yearTo": 2015,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Journey",
    "yearFrom": 2016,
    "yearTo": 2016,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Dodge",
    "model": "Journey",
    "yearFrom": 2017,
    "yearTo": 2017,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Journey",
    "yearFrom": 2018,
    "yearTo": 2019,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Dodge",
    "model": "Journey",
    "yearFrom": 2020,
    "yearTo": 2020,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Journey",
    "yearFrom": 2021,
    "yearTo": 2021,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Dodge",
    "model": "Journey",
    "yearFrom": 2022,
    "yearTo": 2023,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Magnum",
    "yearFrom": 2005,
    "yearTo": 2008,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Monaco",
    "yearFrom": 1990,
    "yearTo": 1992,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Neon",
    "yearFrom": 1994,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Nitro",
    "yearFrom": 2007,
    "yearTo": 2012,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "OMNI",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Ram",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Dodge",
    "model": "Ram",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Ram",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Dodge",
    "model": "Ram",
    "yearFrom": 1999,
    "yearTo": 1999,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Ram",
    "yearFrom": 2000,
    "yearTo": 2000,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Dodge",
    "model": "Ram",
    "yearFrom": 2001,
    "yearTo": 2001,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Ram",
    "yearFrom": 2002,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Ram",
    "yearFrom": 2003,
    "yearTo": 2011,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Dodge",
    "model": "Ram",
    "yearFrom": 2012,
    "yearTo": 2012,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "RAM 50",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Dodge",
    "model": "Ram Van",
    "yearFrom": 1990,
    "yearTo": 2003,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Ram Wagon",
    "yearFrom": 1990,
    "yearTo": 2003,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Ramcharger",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Ramcharger",
    "yearFrom": 1996,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Dodge",
    "model": "Shadow",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Spirit",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Sprinter",
    "yearFrom": 2003,
    "yearTo": 2009,
    "sizeId": "large_truck",
    "source": "judgment-van",
    "confidence": "judgment",
    "note": "Full-size van. No van class. Proposed Large/XL Truck."
  },
  {
    "make": "Dodge",
    "model": "Stealth",
    "yearFrom": 1991,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Stratus",
    "yearFrom": 1995,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Viper",
    "yearFrom": 1992,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Viper",
    "yearFrom": 2008,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "Viper",
    "yearFrom": 2013,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Dodge",
    "model": "W-Series",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Fiat",
    "model": "124 Spider",
    "yearFrom": 2017,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Fiat",
    "model": "500",
    "yearFrom": 2012,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Fiat",
    "model": "500e",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Fiat",
    "model": "500L",
    "yearFrom": 2014,
    "yearTo": 2020,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Fiat",
    "model": "500X",
    "yearFrom": 2016,
    "yearTo": 2023,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Fiat",
    "model": "Ducato",
    "yearFrom": 2019,
    "yearTo": 2019,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Fiat",
    "model": "Ducato",
    "yearFrom": 2020,
    "yearTo": 2021,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Fiat",
    "model": "Ducato",
    "yearFrom": 2022,
    "yearTo": 2022,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Fiat",
    "model": "Ducato",
    "yearFrom": 2023,
    "yearTo": 2023,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Fiat",
    "model": "Freemont",
    "yearFrom": 2011,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Fiat",
    "model": "Freemont",
    "yearFrom": 2012,
    "yearTo": 2012,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Fiat",
    "model": "Freemont",
    "yearFrom": 2013,
    "yearTo": 2013,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Fiat",
    "model": "Freemont",
    "yearFrom": 2014,
    "yearTo": 2015,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Fiat",
    "model": "Freemont",
    "yearFrom": 2016,
    "yearTo": 2016,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "'34",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "A8513",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "A8513",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "A8513",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "A8513",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "A8513",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "A8513",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "A9513",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "A9513",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "A9513",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "A9513",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "A9513",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "A9513",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "A9522",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "A9522",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "A9522",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "A9522",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "A9522",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "A9522",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "Aerostar",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Ford",
    "model": "Aspire",
    "yearFrom": 1994,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "AT8513",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "AT8513",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "AT8513",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "AT8513",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "AT8513",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "AT8513",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "AT9513",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "AT9513",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "AT9513",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "AT9513",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "AT9513",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "AT9513",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "AT9522",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "AT9522",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "AT9522",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "AT9522",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "AT9522",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "AT9522",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "B-750",
    "yearFrom": 2002,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "B600",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "B600",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "B600",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "B600",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "B700",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "B700",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "B700",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "B700",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "B800",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Bronco",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Bronco",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Bronco II",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Bronco Sport",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "C-Max",
    "yearFrom": 2013,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "C800",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "C8000",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "CF6000",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "CF7000",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "CF8000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "CFT8000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "CL9000",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "CL9000",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "Classic Sedan",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "CLT9000",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Contour",
    "yearFrom": 1995,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Cordova Sedan",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Crown Victoria",
    "yearFrom": 1990,
    "yearTo": 2011,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "CT8000",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 1998,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 2000,
    "yearTo": 2002,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 2003,
    "yearTo": 2004,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 2005,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 2006,
    "yearTo": 2008,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 2009,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 2010,
    "yearTo": 2010,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 2011,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 2012,
    "yearTo": 2013,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-150",
    "yearFrom": 2014,
    "yearTo": 2014,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 1998,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 2000,
    "yearTo": 2002,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 2003,
    "yearTo": 2004,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 2005,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 2006,
    "yearTo": 2008,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 2009,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 2010,
    "yearTo": 2010,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 2011,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 2012,
    "yearTo": 2013,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-250",
    "yearFrom": 2014,
    "yearTo": 2014,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 1998,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 2000,
    "yearTo": 2002,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 2003,
    "yearTo": 2004,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 2005,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 2006,
    "yearTo": 2008,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 2009,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 2010,
    "yearTo": 2010,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 2011,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 2012,
    "yearTo": 2013,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-350",
    "yearFrom": 2014,
    "yearTo": 2014,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-450",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-450",
    "yearFrom": 1998,
    "yearTo": 2004,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-450",
    "yearFrom": 2005,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-450",
    "yearFrom": 2006,
    "yearTo": 2008,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-450",
    "yearFrom": 2009,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-450",
    "yearFrom": 2010,
    "yearTo": 2010,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-450",
    "yearFrom": 2011,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-450",
    "yearFrom": 2012,
    "yearTo": 2013,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "E-450",
    "yearFrom": 2014,
    "yearTo": 2014,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "E-550",
    "yearFrom": 2002,
    "yearTo": 2003,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "Ecosport",
    "yearFrom": 2018,
    "yearTo": 2022,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Edge",
    "yearFrom": 2007,
    "yearTo": 2024,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Escape",
    "yearFrom": 2001,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Escort",
    "yearFrom": 1990,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Excursion",
    "yearFrom": 2000,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Expedition",
    "yearFrom": 1997,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Ford",
    "model": "Expedition EL",
    "yearFrom": 2017,
    "yearTo": 2017,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Expedition MAX",
    "yearFrom": 2007,
    "yearTo": 2009,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Ford",
    "model": "Expedition MAX",
    "yearFrom": 2015,
    "yearTo": 2016,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Ford",
    "model": "Expedition MAX",
    "yearFrom": 2018,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Ford",
    "model": "Explorer",
    "yearFrom": 1991,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-3-row",
    "confidence": "judgment",
    "note": "Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV."
  },
  {
    "make": "Ford",
    "model": "Explorer Sport",
    "yearFrom": 2003,
    "yearTo": 2003,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Explorer Sport Trac",
    "yearFrom": 2001,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Explorer Sport Trac",
    "yearFrom": 2007,
    "yearTo": 2010,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "F-150",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "Ford",
    "model": "F-150 Heritage",
    "yearFrom": 2004,
    "yearTo": 2004,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "F-250",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Ford",
    "model": "F-350",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Ford",
    "model": "F-350",
    "yearFrom": 1999,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Ford",
    "model": "F-450",
    "yearFrom": 1999,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Ford",
    "model": "F-550",
    "yearFrom": 1999,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Ford",
    "model": "F-590",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "F-590",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "F-590",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "F-590",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "F-600",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Ford",
    "model": "F-600",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Ford",
    "model": "F-650",
    "yearFrom": 2000,
    "yearTo": 2002,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Ford",
    "model": "F-650",
    "yearFrom": 2004,
    "yearTo": 2008,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Ford",
    "model": "F-700",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "F-700",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "F-700",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "F-700",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "F-700",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "F-700",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "F-750",
    "yearFrom": 2000,
    "yearTo": 2002,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Ford",
    "model": "F-750",
    "yearFrom": 2004,
    "yearTo": 2008,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Ford",
    "model": "F-800",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "F-800",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "F-800",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "F-800",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "F-800",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "F-800",
    "yearFrom": 1998,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "F-Super Duty",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "Ford",
    "model": "Festiva",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Fiesta",
    "yearFrom": 2011,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Five Hundred",
    "yearFrom": 2005,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Flex",
    "yearFrom": 2009,
    "yearTo": 2019,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Focus",
    "yearFrom": 2000,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Freestar",
    "yearFrom": 2004,
    "yearTo": 2007,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Ford",
    "model": "Freestyle",
    "yearFrom": 2005,
    "yearTo": 2006,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Freestyle",
    "yearFrom": 2007,
    "yearTo": 2007,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "FT800",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "FT900",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "FT900",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "FT900",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "FT900",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "FT900",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "FT900",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "Fusion",
    "yearFrom": 2006,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "GT",
    "yearFrom": 2004,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "GT",
    "yearFrom": 2017,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "GT MKII",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "L8000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "L8501",
    "yearFrom": 1997,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "L8501",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "L8511",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "L8513",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "L8513",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "L8513",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "L8513",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "L8513",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "L8513",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "L9000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "L9501",
    "yearFrom": 1997,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "L9501",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "L9511",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "L9513",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "L9513",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "L9513",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "L9513",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "L9513",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "L9513",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "L9522",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LA8000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LA9000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LL9000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LLA9000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LLS9000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LN7000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LN8000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LN9000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LNT8000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LNT9000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LS8000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LS9000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT8000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT8501",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT8501",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT8501",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT8501",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT8501",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT8501",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT8511",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT8513",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT8513",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT8513",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT8513",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT8513",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT8513",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT9000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT9501",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT9501",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT9501",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT9501",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT9501",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT9501",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT9511",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT9513",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT9513",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT9513",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT9513",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT9513",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT9513",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT9522",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT9522",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT9522",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT9522",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LT9522",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LT9522",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "LTA9000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LTL9000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LTLA9000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LTLS9000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LTS8000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "LTS9000",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Malibu Sedan",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Maverick",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "Ford",
    "model": "Mustang",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Mustang GTD",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Mustang Mach-E",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "P600",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "P600",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "P600",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "P600",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "P700",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "P800",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Probe",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Ranger",
    "yearFrom": 1990,
    "yearTo": 2011,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "Ford",
    "model": "Ranger",
    "yearFrom": 2019,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "Ford",
    "model": "Recreational Vehicle",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Recreational Vehicle",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "Recreational Vehicle",
    "yearFrom": 1993,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Recreational Vehicle",
    "yearFrom": 1994,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "Taurus",
    "yearFrom": 1990,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Taurus X",
    "yearFrom": 2008,
    "yearTo": 2008,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Ford",
    "model": "Taurus X",
    "yearFrom": 2009,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Ford",
    "model": "Tempo",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Thunderbird",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Thunderbird",
    "yearFrom": 2002,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Ford",
    "model": "Transit",
    "yearFrom": 2015,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "judgment-van",
    "confidence": "judgment",
    "note": "Full-size van. No van class. Proposed Large/XL Truck."
  },
  {
    "make": "Ford",
    "model": "Transit Connect",
    "yearFrom": 2010,
    "yearTo": 2023,
    "sizeId": "suv",
    "source": "judgment-van",
    "confidence": "judgment",
    "note": "Compact van. No van class. Proposed Compact/Mid SUV."
  },
  {
    "make": "Ford",
    "model": "Windstar",
    "yearFrom": 1995,
    "yearTo": 2003,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Ford",
    "model": "ZX2",
    "yearFrom": 1999,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Genesis",
    "model": "G70",
    "yearFrom": 2019,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Genesis",
    "model": "G80",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Genesis",
    "model": "G90",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Genesis",
    "model": "GV60",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Genesis",
    "model": "GV60 Magma",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Genesis",
    "model": "GV70",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Genesis",
    "model": "GV80",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "GMC",
    "model": "Acadia",
    "yearFrom": 2007,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "GMC",
    "model": "ACL",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "ACM",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "AT",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "CACL",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "Canyon",
    "yearFrom": 2004,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "GMC",
    "model": "CNR",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "Cruise Origin AV",
    "yearFrom": 2024,
    "yearTo": 2024,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "GMC",
    "model": "CWG",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "DK",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "DS",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "Electric Vehicle",
    "yearFrom": 1997,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "GMC",
    "model": "Envoy",
    "yearFrom": 2002,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "GMC",
    "model": "FE",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "Geo Tracker",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "Hi-Cube",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "Hummer EV Pickup",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "Hummer EV SUV",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "GMC",
    "model": "Jimmy",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "GMC",
    "model": "Jimmy Utility",
    "yearFrom": 1995,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "GMC",
    "model": "Magna Van",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "NE",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "NR",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "P Truck Forward",
    "yearFrom": 1992,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "GMC",
    "model": "R Conventional",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "Rally",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "GMC",
    "model": "S15 Pickup",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "S15 Utility",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "GMC",
    "model": "Safari",
    "yearFrom": 1990,
    "yearTo": 2005,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "GMC",
    "model": "Savana",
    "yearFrom": 1996,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "judgment-van",
    "confidence": "judgment",
    "note": "Full-size van. No van class. Proposed Large/XL Truck."
  },
  {
    "make": "GMC",
    "model": "Sierra",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "GMC",
    "model": "Sierra",
    "yearFrom": 1994,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "Sierra HD",
    "yearFrom": 2019,
    "yearTo": 2019,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "GMC",
    "model": "Sierra HD",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "GMC",
    "model": "Sierra Limited",
    "yearFrom": 2019,
    "yearTo": 2019,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "Sierra Limited",
    "yearFrom": 2022,
    "yearTo": 2022,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "Sonoma",
    "yearFrom": 1991,
    "yearTo": 2004,
    "sizeId": "truck",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "GMC",
    "model": "Suburban",
    "yearFrom": 1990,
    "yearTo": 2000,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "GMC",
    "model": "Terrain",
    "yearFrom": 2009,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "GMC",
    "model": "V Conventional",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "Value Van",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "Vandura",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WB",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WCA",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WCL",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WCM",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WCS",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WHEB",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WHL",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WHLB",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WHM",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WHR",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WHS",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WIA",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WIL",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WIM",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "WIS",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "GMC",
    "model": "Yukon",
    "yearFrom": 1992,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "GMC",
    "model": "Yukon XL",
    "yearFrom": 1995,
    "yearTo": 1995,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "GMC",
    "model": "Yukon XL",
    "yearFrom": 2000,
    "yearTo": 2011,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "GMC",
    "model": "Yukon XL",
    "yearFrom": 2015,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Honda",
    "model": "Accord",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "Accord Crosstour",
    "yearFrom": 2010,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Honda",
    "model": "Civic",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "Civic Si",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "Civic Si",
    "yearFrom": 2022,
    "yearTo": 2026,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "Civic Type R",
    "yearFrom": 2017,
    "yearTo": 2021,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "Civic Type R",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "Clarity",
    "yearFrom": 2017,
    "yearTo": 2021,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "CR-V",
    "yearFrom": 1997,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Honda",
    "model": "CR-Z",
    "yearFrom": 2011,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "Crosstour",
    "yearFrom": 2012,
    "yearTo": 2015,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Honda",
    "model": "del Sol",
    "yearFrom": 1994,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "Element",
    "yearFrom": 2003,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Honda",
    "model": "EV Plus",
    "yearFrom": 1997,
    "yearTo": 1999,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "FCX Clarity",
    "yearFrom": 2004,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "Fit",
    "yearFrom": 2007,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "HR-V",
    "yearFrom": 2016,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Honda",
    "model": "Insight",
    "yearFrom": 2000,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "Insight",
    "yearFrom": 2019,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "Odyssey",
    "yearFrom": 1995,
    "yearTo": 2027,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Honda",
    "model": "Passport",
    "yearFrom": 1994,
    "yearTo": 2002,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Honda",
    "model": "Passport",
    "yearFrom": 2019,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Honda",
    "model": "Pilot",
    "yearFrom": 2003,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-3-row",
    "confidence": "judgment",
    "note": "Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV."
  },
  {
    "make": "Honda",
    "model": "Prelude",
    "yearFrom": 1990,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "Prelude",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Honda",
    "model": "Prologue",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Honda",
    "model": "Ridgeline",
    "yearFrom": 2006,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "Honda",
    "model": "S2000",
    "yearFrom": 2000,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hummer",
    "model": "H1",
    "yearFrom": 1991,
    "yearTo": 2006,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Hummer",
    "model": "H2",
    "yearFrom": 2003,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Hummer",
    "model": "H3",
    "yearFrom": 2006,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Hummer",
    "model": "H3T",
    "yearFrom": 2009,
    "yearTo": 2009,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Hyundai",
    "model": "Accent",
    "yearFrom": 1995,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Azera",
    "yearFrom": 2006,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Elantra",
    "yearFrom": 1992,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Elantra GT",
    "yearFrom": 2017,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Elantra N",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Elantra Touring",
    "yearFrom": 2010,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Entourage",
    "yearFrom": 2006,
    "yearTo": 2014,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Hyundai",
    "model": "Equus",
    "yearFrom": 2011,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Excel",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Genesis",
    "yearFrom": 2009,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Genesis Coupe",
    "yearFrom": 2010,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Ioniq",
    "yearFrom": 2017,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Ioniq 5",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Hyundai",
    "model": "Ioniq 5 N",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Hyundai",
    "model": "Ioniq 6",
    "yearFrom": 2023,
    "yearTo": 2026,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Ioniq 6 N",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Ioniq 9",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Hyundai",
    "model": "Kona",
    "yearFrom": 2018,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Hyundai",
    "model": "Kona N",
    "yearFrom": 2022,
    "yearTo": 2023,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Hyundai",
    "model": "Nexo",
    "yearFrom": 2019,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Hyundai",
    "model": "Palisade",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-3-row",
    "confidence": "judgment",
    "note": "Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV."
  },
  {
    "make": "Hyundai",
    "model": "Santa Cruz",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "Hyundai",
    "model": "Santa Fe",
    "yearFrom": 2001,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Hyundai",
    "model": "Santa Fe Sport",
    "yearFrom": 2013,
    "yearTo": 2018,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Hyundai",
    "model": "Santa Fe XL",
    "yearFrom": 2019,
    "yearTo": 2019,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Hyundai",
    "model": "Scoupe",
    "yearFrom": 1991,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Sonata",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Tiburon",
    "yearFrom": 1997,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Tucson",
    "yearFrom": 2005,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Hyundai",
    "model": "Veloster",
    "yearFrom": 2012,
    "yearTo": 2021,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Veloster N",
    "yearFrom": 2019,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Venue",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "Veracruz",
    "yearFrom": 2007,
    "yearTo": 2013,
    "sizeId": "suv",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Hyundai",
    "model": "Xcient",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Hyundai",
    "model": "XG300",
    "yearFrom": 2001,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "XG350",
    "yearFrom": 2002,
    "yearTo": 2004,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Hyundai",
    "model": "XG350",
    "yearFrom": 2005,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Infiniti",
    "model": "EX35",
    "yearFrom": 2008,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "FX35",
    "yearFrom": 2003,
    "yearTo": 2010,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Infiniti",
    "model": "FX35",
    "yearFrom": 2012,
    "yearTo": 2012,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Infiniti",
    "model": "FX37",
    "yearFrom": 2013,
    "yearTo": 2013,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Infiniti",
    "model": "FX45",
    "yearFrom": 2003,
    "yearTo": 2008,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Infiniti",
    "model": "FX50",
    "yearFrom": 2009,
    "yearTo": 2013,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Infiniti",
    "model": "G20",
    "yearFrom": 1991,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "G20",
    "yearFrom": 1999,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "G25",
    "yearFrom": 2011,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "G35",
    "yearFrom": 2003,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "G37",
    "yearFrom": 2008,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "I30",
    "yearFrom": 1996,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "I35",
    "yearFrom": 2002,
    "yearTo": 2004,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "J30",
    "yearFrom": 1993,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "JX35",
    "yearFrom": 2013,
    "yearTo": 2013,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Infiniti",
    "model": "M30",
    "yearFrom": 1990,
    "yearTo": 1992,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "M35",
    "yearFrom": 2006,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "M35h",
    "yearFrom": 2012,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "M37",
    "yearFrom": 2011,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "M45",
    "yearFrom": 2003,
    "yearTo": 2004,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "M45",
    "yearFrom": 2006,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "M56",
    "yearFrom": 2011,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "Q40",
    "yearFrom": 2015,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "Q45",
    "yearFrom": 1990,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "Q50",
    "yearFrom": 2014,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "Q60",
    "yearFrom": 2014,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "Q60",
    "yearFrom": 2017,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "Q70",
    "yearFrom": 2014,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "Q70L",
    "yearFrom": 2015,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "QX30",
    "yearFrom": 2017,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "QX4",
    "yearFrom": 1997,
    "yearTo": 2003,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Infiniti",
    "model": "QX50",
    "yearFrom": 2014,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Infiniti",
    "model": "QX50",
    "yearFrom": 2019,
    "yearTo": 2025,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Infiniti",
    "model": "QX55",
    "yearFrom": 2022,
    "yearTo": 2025,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Infiniti",
    "model": "QX56",
    "yearFrom": 2003,
    "yearTo": 2013,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Infiniti",
    "model": "QX60",
    "yearFrom": 2014,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Infiniti",
    "model": "QX65",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Infiniti",
    "model": "QX70",
    "yearFrom": 2014,
    "yearTo": 2018,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Infiniti",
    "model": "QX80",
    "yearFrom": 2014,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Jaguar",
    "model": "E-PACE",
    "yearFrom": 2018,
    "yearTo": 2024,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jaguar",
    "model": "F-PACE",
    "yearFrom": 2017,
    "yearTo": 2026,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jaguar",
    "model": "F-TYPE",
    "yearFrom": 2014,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Jaguar",
    "model": "I-PACE",
    "yearFrom": 2019,
    "yearTo": 2024,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jaguar",
    "model": "S-Type",
    "yearFrom": 2000,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Jaguar",
    "model": "Vanden Plas",
    "yearFrom": 1990,
    "yearTo": 2004,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Jaguar",
    "model": "X-Type",
    "yearFrom": 2002,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Jaguar",
    "model": "XE",
    "yearFrom": 2017,
    "yearTo": 2021,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Jaguar",
    "model": "XF",
    "yearFrom": 2009,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Jaguar",
    "model": "XJ",
    "yearFrom": 2002,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Jaguar",
    "model": "XJ12",
    "yearFrom": 1991,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Jaguar",
    "model": "XJ6",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Jaguar",
    "model": "XJ8",
    "yearFrom": 1998,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Jaguar",
    "model": "XJR",
    "yearFrom": 1995,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Jaguar",
    "model": "XJS",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Jaguar",
    "model": "XK",
    "yearFrom": 2000,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Jaguar",
    "model": "XK8",
    "yearFrom": 1997,
    "yearTo": 2004,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 1997,
    "yearTo": 1997,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 1998,
    "yearTo": 2000,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 2001,
    "yearTo": 2001,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 2002,
    "yearTo": 2002,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 2003,
    "yearTo": 2004,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 2005,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 2006,
    "yearTo": 2007,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 2008,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 2014,
    "yearTo": 2015,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 2016,
    "yearTo": 2019,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 2020,
    "yearTo": 2021,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 2022,
    "yearTo": 2022,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 2023,
    "yearTo": 2023,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Comanche",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Comanche",
    "yearFrom": 1991,
    "yearTo": 1992,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Commander",
    "yearFrom": 2006,
    "yearTo": 2007,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Commander",
    "yearFrom": 2008,
    "yearTo": 2010,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Compass",
    "yearFrom": 2006,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Jeep",
    "model": "Gladiator",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "Jeep",
    "model": "Grand Cherokee",
    "yearFrom": 1993,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-3-row",
    "confidence": "judgment",
    "note": "Midsize SUV. Confirm Compact/Mid SUV versus Large/XL SUV."
  },
  {
    "make": "Jeep",
    "model": "Grand Cherokee L",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-3-row",
    "confidence": "judgment",
    "note": "Extended 3-row Grand Cherokee. Confirm Compact/Mid SUV versus Large/XL SUV."
  },
  {
    "make": "Jeep",
    "model": "Grand Wagoneer",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Jeep",
    "model": "Grand Wagoneer",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Jeep",
    "model": "Grand Wagoneer L",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Jeep",
    "model": "Liberty",
    "yearFrom": 1993,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Liberty",
    "yearFrom": 1996,
    "yearTo": 1996,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Liberty",
    "yearFrom": 1997,
    "yearTo": 1997,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Liberty",
    "yearFrom": 1998,
    "yearTo": 2000,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Liberty",
    "yearFrom": 2001,
    "yearTo": 2004,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Liberty",
    "yearFrom": 2005,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Liberty",
    "yearFrom": 2006,
    "yearTo": 2007,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Liberty",
    "yearFrom": 2008,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Liberty",
    "yearFrom": 2012,
    "yearTo": 2012,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Liberty",
    "yearFrom": 2013,
    "yearTo": 2013,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Patriot",
    "yearFrom": 2007,
    "yearTo": 2007,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Patriot",
    "yearFrom": 2008,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Patriot",
    "yearFrom": 2012,
    "yearTo": 2012,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Patriot",
    "yearFrom": 2013,
    "yearTo": 2013,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Patriot",
    "yearFrom": 2014,
    "yearTo": 2015,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Patriot",
    "yearFrom": 2016,
    "yearTo": 2018,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Recon",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Renegade",
    "yearFrom": 2015,
    "yearTo": 2023,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Wagoneer",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Jeep",
    "model": "Wagoneer",
    "yearFrom": 2022,
    "yearTo": 2025,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Jeep",
    "model": "Wagoneer L",
    "yearFrom": 2024,
    "yearTo": 2025,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Jeep",
    "model": "Wagoneer S",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Wrangler",
    "yearFrom": 1990,
    "yearTo": 2000,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Wrangler",
    "yearFrom": 2001,
    "yearTo": 2004,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Jeep",
    "model": "Wrangler",
    "yearFrom": 2005,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Jeep",
    "model": "Wrangler JK",
    "yearFrom": 2018,
    "yearTo": 2018,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Kia",
    "model": "Amanti",
    "yearFrom": 2004,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Kia",
    "model": "Borrego",
    "yearFrom": 2009,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Kia",
    "model": "Borrego",
    "yearFrom": 2010,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Kia",
    "model": "Cadenza",
    "yearFrom": 2014,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Kia",
    "model": "Carnival",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Kia",
    "model": "EV3",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Kia",
    "model": "EV6",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Kia",
    "model": "EV9",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Kia",
    "model": "Forte",
    "yearFrom": 2010,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Kia",
    "model": "Forte Koup",
    "yearFrom": 2016,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Kia",
    "model": "K4",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Kia",
    "model": "K5",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Kia",
    "model": "K900",
    "yearFrom": 2015,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Kia",
    "model": "Miami",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Kia",
    "model": "Niro",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Kia",
    "model": "Optima",
    "yearFrom": 2001,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Kia",
    "model": "Rio",
    "yearFrom": 2001,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Kia",
    "model": "Rondo",
    "yearFrom": 2007,
    "yearTo": 2016,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Kia",
    "model": "Sedona",
    "yearFrom": 2001,
    "yearTo": 2021,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Kia",
    "model": "Seltos",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Kia",
    "model": "Sephia",
    "yearFrom": 1993,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Kia",
    "model": "Sorento",
    "yearFrom": 2001,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Kia",
    "model": "Sorento",
    "yearFrom": 2011,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Kia",
    "model": "Soul",
    "yearFrom": 2010,
    "yearTo": 2025,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Kia",
    "model": "Spectra",
    "yearFrom": 2000,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Kia",
    "model": "Sportage",
    "yearFrom": 1995,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Kia",
    "model": "Stinger",
    "yearFrom": 2018,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Kia",
    "model": "Telluride",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-3-row",
    "confidence": "judgment",
    "note": "Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV."
  },
  {
    "make": "Land Rover",
    "model": "110\" WB",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "88” WB",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "90\" WB",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "Defender",
    "yearFrom": 1993,
    "yearTo": 1995,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "Defender",
    "yearFrom": 1997,
    "yearTo": 1997,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "Defender",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "Discovery",
    "yearFrom": 1994,
    "yearTo": 2004,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "Discovery",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "Discovery Sport",
    "yearFrom": 2015,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "Freelander",
    "yearFrom": 2002,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "LR2",
    "yearFrom": 2008,
    "yearTo": 2015,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "LR3",
    "yearFrom": 2005,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "LR4",
    "yearFrom": 2010,
    "yearTo": 2016,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "New Range Rover",
    "yearFrom": 2022,
    "yearTo": 2022,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "Range Rover",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "Range Rover Evoque",
    "yearFrom": 2012,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "Range Rover Sport",
    "yearFrom": 2006,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Land Rover",
    "model": "Range Rover Velar",
    "yearFrom": 2018,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lexus",
    "model": "CT",
    "yearFrom": 2011,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lexus",
    "model": "ES",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lexus",
    "model": "GS",
    "yearFrom": 1993,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lexus",
    "model": "GX",
    "yearFrom": 2003,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lexus",
    "model": "HS",
    "yearFrom": 2010,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lexus",
    "model": "IS",
    "yearFrom": 2001,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lexus",
    "model": "LC",
    "yearFrom": 2018,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lexus",
    "model": "LFA",
    "yearFrom": 2012,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lexus",
    "model": "LS",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lexus",
    "model": "LX",
    "yearFrom": 1996,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lexus",
    "model": "NX",
    "yearFrom": 2015,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lexus",
    "model": "RC",
    "yearFrom": 2015,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lexus",
    "model": "RX",
    "yearFrom": 1999,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lexus",
    "model": "RZ",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lexus",
    "model": "SC",
    "yearFrom": 1992,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lexus",
    "model": "TX",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lexus",
    "model": "TZ",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lexus",
    "model": "UX",
    "yearFrom": 2019,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lincoln",
    "model": "Aviator",
    "yearFrom": 2003,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lincoln",
    "model": "Aviator",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lincoln",
    "model": "Blackwood",
    "yearFrom": 2002,
    "yearTo": 2003,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Lincoln",
    "model": "Continental",
    "yearFrom": 1990,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lincoln",
    "model": "Continental",
    "yearFrom": 2017,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lincoln",
    "model": "Corsair",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lincoln",
    "model": "LS",
    "yearFrom": 2000,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lincoln",
    "model": "Mark",
    "yearFrom": 1990,
    "yearTo": 1998,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lincoln",
    "model": "Mark LT",
    "yearFrom": 2006,
    "yearTo": 2008,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Lincoln",
    "model": "MKC",
    "yearFrom": 2015,
    "yearTo": 2019,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lincoln",
    "model": "MKS",
    "yearFrom": 2009,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lincoln",
    "model": "MKT",
    "yearFrom": 2010,
    "yearTo": 2019,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lincoln",
    "model": "MKX",
    "yearFrom": 2007,
    "yearTo": 2018,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lincoln",
    "model": "MKZ",
    "yearFrom": 2007,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lincoln",
    "model": "Nautilus",
    "yearFrom": 2019,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lincoln",
    "model": "Navigator",
    "yearFrom": 1998,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Lincoln",
    "model": "Navigator L",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Lincoln",
    "model": "Town Car",
    "yearFrom": 1990,
    "yearTo": 2011,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Lincoln",
    "model": "Zephyr",
    "yearFrom": 2006,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "323",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "626",
    "yearFrom": 1990,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "929",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "B-Series",
    "yearFrom": 1990,
    "yearTo": 2010,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mazda",
    "model": "CX-3",
    "yearFrom": 2016,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "CX-30",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mazda",
    "model": "CX-5",
    "yearFrom": 2013,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mazda",
    "model": "CX-50",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mazda",
    "model": "CX-7",
    "yearFrom": 2007,
    "yearTo": 2012,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mazda",
    "model": "CX-70",
    "yearFrom": 2025,
    "yearTo": 2026,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mazda",
    "model": "CX-9",
    "yearFrom": 2007,
    "yearTo": 2023,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mazda",
    "model": "CX-90",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-3-row",
    "confidence": "judgment",
    "note": "Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV."
  },
  {
    "make": "Mazda",
    "model": "Mazda2",
    "yearFrom": 2011,
    "yearTo": 2021,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "Mazda3",
    "yearFrom": 2004,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Mazda",
    "model": "Mazda5",
    "yearFrom": 2006,
    "yearTo": 2015,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Mazda",
    "model": "Mazda6",
    "yearFrom": 2003,
    "yearTo": 2021,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "Millenia",
    "yearFrom": 1995,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "MPV",
    "yearFrom": 1990,
    "yearTo": 2006,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Mazda",
    "model": "MX-3",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "MX-30",
    "yearFrom": 2022,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "MX-5",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "MX-5",
    "yearFrom": 1999,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "MX-6",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "MX-6",
    "yearFrom": 1996,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "Navajo",
    "yearFrom": 1991,
    "yearTo": 1994,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mazda",
    "model": "Protege",
    "yearFrom": 1990,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "RX-7",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "RX-7",
    "yearFrom": 1993,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mazda",
    "model": "RX-8",
    "yearFrom": 2004,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Mazda",
    "model": "Tribute",
    "yearFrom": 2001,
    "yearTo": 2006,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mazda",
    "model": "Tribute",
    "yearFrom": 2008,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "190",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "300",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "350",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "400",
    "yearFrom": 1992,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "420",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "500",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "560",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "600",
    "yearFrom": 1992,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "A-Class",
    "yearFrom": 2019,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "AMG GT",
    "yearFrom": 2016,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "B-Class",
    "yearFrom": 2011,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "B-Class",
    "yearFrom": 2014,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "C-Class",
    "yearFrom": 1994,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "C-Class",
    "yearFrom": 2017,
    "yearTo": 2020,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "C-Class",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "CL-Class",
    "yearFrom": 1998,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "CLA-Class",
    "yearFrom": 2014,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "CLE",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "CLK-Class",
    "yearFrom": 1998,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "CLS-Class",
    "yearFrom": 2005,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "E-Class",
    "yearFrom": 1994,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "EQB-Class",
    "yearFrom": 2022,
    "yearTo": 2025,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "EQE-Class Sedan",
    "yearFrom": 2023,
    "yearTo": 2026,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "EQE-Class SUV",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "EQS-Class Sedan",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "EQS-Class SUV",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "eSprinter",
    "yearFrom": 2024,
    "yearTo": 2025,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mercedes-Benz",
    "model": "eSprinter",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "G-Class",
    "yearFrom": 1999,
    "yearTo": 1999,
    "sizeId": "suv",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Mercedes-Benz",
    "model": "G-Class",
    "yearFrom": 2002,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "GL-Class",
    "yearFrom": 2006,
    "yearTo": 2016,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "GLA-Class",
    "yearFrom": 2015,
    "yearTo": 2026,
    "sizeId": "suv",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Mercedes-Benz",
    "model": "GLB-Class",
    "yearFrom": 2020,
    "yearTo": 2026,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "GLC-Class",
    "yearFrom": 2016,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "GLE-Class",
    "yearFrom": 2016,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "GLK-Class",
    "yearFrom": 2010,
    "yearTo": 2020,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "GLS-Class",
    "yearFrom": 2016,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "L1013",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mercedes-Benz",
    "model": "L1113",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mercedes-Benz",
    "model": "L1116",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mercedes-Benz",
    "model": "L1117",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mercedes-Benz",
    "model": "L1316",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mercedes-Benz",
    "model": "L1317",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mercedes-Benz",
    "model": "L1319",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mercedes-Benz",
    "model": "L1418",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mercedes-Benz",
    "model": "L1419",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mercedes-Benz",
    "model": "LP1219",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mercedes-Benz",
    "model": "LP1419",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mercedes-Benz",
    "model": "LPS1525",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mercedes-Benz",
    "model": "M-Class",
    "yearFrom": 1995,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "M-Class",
    "yearFrom": 2016,
    "yearTo": 2019,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "Metris",
    "yearFrom": 2016,
    "yearTo": 2023,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "ML-Class",
    "yearFrom": 2012,
    "yearTo": 2015,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "R-Class",
    "yearFrom": 2006,
    "yearTo": 2013,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "S-Class",
    "yearFrom": 1994,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "SL-Class",
    "yearFrom": 1994,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "SL-Class",
    "yearFrom": 2011,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "SLC-Class",
    "yearFrom": 2017,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "SLK-Class",
    "yearFrom": 1998,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "SLR McLaren",
    "yearFrom": 2004,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "SLS-Class",
    "yearFrom": 2011,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercedes-Benz",
    "model": "Sprinter",
    "yearFrom": 2010,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "judgment-van",
    "confidence": "judgment",
    "note": "Full-size van. No van class. Proposed Large/XL Truck."
  },
  {
    "make": "Mercury",
    "model": "Capri",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercury",
    "model": "Cougar",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercury",
    "model": "Cougar",
    "yearFrom": 1999,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercury",
    "model": "Grand Marquis",
    "yearFrom": 1990,
    "yearTo": 2011,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercury",
    "model": "Marauder",
    "yearFrom": 2004,
    "yearTo": 2004,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercury",
    "model": "Mariner",
    "yearFrom": 2005,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercury",
    "model": "Milan",
    "yearFrom": 2006,
    "yearTo": 2011,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercury",
    "model": "Montego",
    "yearFrom": 2005,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercury",
    "model": "Monterey",
    "yearFrom": 2004,
    "yearTo": 2007,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercury",
    "model": "Mountaineer",
    "yearFrom": 1997,
    "yearTo": 2010,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mercury",
    "model": "Mystique",
    "yearFrom": 1995,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercury",
    "model": "Sable",
    "yearFrom": 1990,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercury",
    "model": "Sable",
    "yearFrom": 2008,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercury",
    "model": "Topaz",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercury",
    "model": "Tracer",
    "yearFrom": 1990,
    "yearTo": 1999,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mercury",
    "model": "Villager",
    "yearFrom": 1993,
    "yearTo": 2002,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Mini",
    "model": "Clubman",
    "yearFrom": 2008,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mini",
    "model": "Clubman",
    "yearFrom": 2016,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mini",
    "model": "Cooper",
    "yearFrom": 2002,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mini",
    "model": "Cooper Convertible",
    "yearFrom": 2004,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mini",
    "model": "Cooper Coupe",
    "yearFrom": 2012,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mini",
    "model": "Cooper Roadster",
    "yearFrom": 2012,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mini",
    "model": "Countryman",
    "yearFrom": 2011,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mini",
    "model": "Countryman",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mini",
    "model": "FL",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mini",
    "model": "Hardtop",
    "yearFrom": 2009,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mini",
    "model": "KW",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mini",
    "model": "Mack",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mini",
    "model": "Paceman",
    "yearFrom": 2013,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mini",
    "model": "Pete",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mitsubishi",
    "model": "3000GT",
    "yearFrom": 1991,
    "yearTo": 1999,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "Diamante",
    "yearFrom": 1992,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "Eclipse",
    "yearFrom": 1990,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "Eclipse Cross",
    "yearFrom": 2018,
    "yearTo": 2026,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mitsubishi",
    "model": "Endeavor",
    "yearFrom": 2004,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mitsubishi",
    "model": "Expo",
    "yearFrom": 1992,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "FE639",
    "yearFrom": 2001,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mitsubishi",
    "model": "FE640",
    "yearFrom": 2001,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mitsubishi",
    "model": "FE640DW",
    "yearFrom": 2002,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mitsubishi",
    "model": "FE649",
    "yearFrom": 2001,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mitsubishi",
    "model": "FEC7US / eCanter",
    "yearFrom": 2017,
    "yearTo": 2017,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mitsubishi",
    "model": "FG639",
    "yearFrom": 2001,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mitsubishi",
    "model": "FG649",
    "yearFrom": 2002,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mitsubishi",
    "model": "FH211",
    "yearFrom": 2001,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mitsubishi",
    "model": "FK617",
    "yearFrom": 2001,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mitsubishi",
    "model": "FM617",
    "yearFrom": 2001,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mitsubishi",
    "model": "FM657",
    "yearFrom": 2001,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mitsubishi",
    "model": "Galant",
    "yearFrom": 1990,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "i-MiEV",
    "yearFrom": 2012,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "Lancer",
    "yearFrom": 2002,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "Lancer Evolution",
    "yearFrom": 2003,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "Lancer Evolution",
    "yearFrom": 2008,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "Lancer SportBack",
    "yearFrom": 2004,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "Lancer SportBack",
    "yearFrom": 2009,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "Mighty Max",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "truck",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Mitsubishi",
    "model": "Mirage",
    "yearFrom": 1990,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "Mirage",
    "yearFrom": 2014,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "Mirage G4",
    "yearFrom": 2017,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "Montero",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mitsubishi",
    "model": "Montero",
    "yearFrom": 1994,
    "yearTo": 2006,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mitsubishi",
    "model": "Montero Sport",
    "yearFrom": 1991,
    "yearTo": 1993,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mitsubishi",
    "model": "Montero Sport",
    "yearFrom": 1997,
    "yearTo": 2004,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mitsubishi",
    "model": "Outlander",
    "yearFrom": 2003,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mitsubishi",
    "model": "Outlander Sport",
    "yearFrom": 2011,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mitsubishi",
    "model": "Precis",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "Raider",
    "yearFrom": 1993,
    "yearTo": 2010,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Mitsubishi",
    "model": "RVR",
    "yearFrom": 2011,
    "yearTo": 2022,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mitsubishi",
    "model": "Sigma",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "SPX",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mitsubishi",
    "model": "Starion",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Mitsubishi",
    "model": "Van",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Mitsubishi",
    "model": "Wagon",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Nissan",
    "model": "200SX",
    "yearFrom": 1995,
    "yearTo": 1998,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "240SX",
    "yearFrom": 1990,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "300ZX",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "350Z",
    "yearFrom": 2003,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "370Z",
    "yearFrom": 2009,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Altima",
    "yearFrom": 1993,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Altra",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Altra-EV",
    "yearFrom": 1999,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Altra-EV",
    "yearFrom": 2004,
    "yearTo": 2004,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Ariya Hatchback",
    "yearFrom": 2023,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Ariya MPV",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Nissan",
    "model": "Armada",
    "yearFrom": 2002,
    "yearTo": 2015,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Nissan",
    "model": "Armada",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Nissan",
    "model": "Axxess",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Cube",
    "yearFrom": 2009,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Nissan",
    "model": "Cube",
    "yearFrom": 2010,
    "yearTo": 2011,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Nissan",
    "model": "Cube",
    "yearFrom": 2012,
    "yearTo": 2014,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Nissan",
    "model": "Frontier",
    "yearFrom": 1998,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "Nissan",
    "model": "GT-R",
    "yearFrom": 2009,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Juke",
    "yearFrom": 2011,
    "yearTo": 2018,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Nissan",
    "model": "Kicks",
    "yearFrom": 2018,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Kicks MPV",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Nissan",
    "model": "Kicks Play",
    "yearFrom": 2025,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Leaf",
    "yearFrom": 2011,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Maxima",
    "yearFrom": 1990,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Maxima",
    "yearFrom": 2016,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Micra",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Murano",
    "yearFrom": 2002,
    "yearTo": 2007,
    "sizeId": "suv",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Nissan",
    "model": "Murano",
    "yearFrom": 2009,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Nissan",
    "model": "Nissan Z",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "NV",
    "yearFrom": 2012,
    "yearTo": 2021,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Nissan",
    "model": "NV200",
    "yearFrom": 2013,
    "yearTo": 2015,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Nissan",
    "model": "NV200",
    "yearFrom": 2016,
    "yearTo": 2016,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Nissan",
    "model": "NV200",
    "yearFrom": 2017,
    "yearTo": 2017,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Nissan",
    "model": "NV200",
    "yearFrom": 2018,
    "yearTo": 2024,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Nissan",
    "model": "NX",
    "yearFrom": 1991,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Pathfinder",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-3-row",
    "confidence": "judgment",
    "note": "Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV."
  },
  {
    "make": "Nissan",
    "model": "Pickup",
    "yearFrom": 1990,
    "yearTo": 1997,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Nissan",
    "model": "PULSAR",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Quest",
    "yearFrom": 1993,
    "yearTo": 2009,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Nissan",
    "model": "Quest",
    "yearFrom": 2011,
    "yearTo": 2017,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Nissan",
    "model": "Rogue",
    "yearFrom": 2008,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Nissan",
    "model": "Rogue Select",
    "yearFrom": 2014,
    "yearTo": 2014,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Nissan",
    "model": "Rogue Sport",
    "yearFrom": 2017,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Sentra",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Sentra Classic",
    "yearFrom": 1991,
    "yearTo": 1992,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Sentra Classic",
    "yearFrom": 1995,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Stanza",
    "yearFrom": 1990,
    "yearTo": 1992,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Titan",
    "yearFrom": 2002,
    "yearTo": 2024,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "Nissan",
    "model": "Van",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Nissan",
    "model": "Versa",
    "yearFrom": 2007,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "Versa Note",
    "yearFrom": 2014,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Nissan",
    "model": "X-Trail",
    "yearFrom": 2005,
    "yearTo": 2006,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Nissan",
    "model": "Xterra",
    "yearFrom": 2000,
    "yearTo": 2015,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Pontiac",
    "model": "6000",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Aztek",
    "yearFrom": 2000,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Pontiac",
    "model": "Bonneville",
    "yearFrom": 1990,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Firebird",
    "yearFrom": 1990,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Firefly",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "G3",
    "yearFrom": 2008,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "G5",
    "yearFrom": 2007,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "G6",
    "yearFrom": 2005,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "G8",
    "yearFrom": 2008,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Grand AM",
    "yearFrom": 1990,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Grand Prix",
    "yearFrom": 1990,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "GTO",
    "yearFrom": 2004,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Lemans",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Matiz",
    "yearFrom": 2007,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Matiz",
    "yearFrom": 2010,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Montana",
    "yearFrom": 1999,
    "yearTo": 2004,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Pontiac",
    "model": "Montana SV6",
    "yearFrom": 2005,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Pontiac",
    "model": "Pursuit",
    "yearFrom": 2005,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Solstice",
    "yearFrom": 2006,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Sunbird",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Sunfire",
    "yearFrom": 1996,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Tempest",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Torrent",
    "yearFrom": 2006,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Pontiac",
    "model": "Trans Sport",
    "yearFrom": 1990,
    "yearTo": 1998,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Pontiac",
    "model": "Vibe",
    "yearFrom": 2003,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Pontiac",
    "model": "Wave",
    "yearFrom": 2005,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Porsche",
    "model": "718 Boxster",
    "yearFrom": 2017,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Porsche",
    "model": "718 Cayman",
    "yearFrom": 2017,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Porsche",
    "model": "718 Spyder",
    "yearFrom": 2020,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Porsche",
    "model": "718 Spyder",
    "yearFrom": 2022,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Porsche",
    "model": "911",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Porsche",
    "model": "918",
    "yearFrom": 2015,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Porsche",
    "model": "928",
    "yearFrom": 1990,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Porsche",
    "model": "944",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Porsche",
    "model": "968",
    "yearFrom": 1992,
    "yearTo": 1994,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Porsche",
    "model": "Boxster",
    "yearFrom": 1997,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Porsche",
    "model": "Cayenne",
    "yearFrom": 2003,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Porsche",
    "model": "Cayman",
    "yearFrom": 2006,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Porsche",
    "model": "Macan",
    "yearFrom": 2015,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Porsche",
    "model": "Panamera",
    "yearFrom": 2010,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Porsche",
    "model": "Taycan",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "RAM",
    "model": "1500",
    "yearFrom": 2013,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "RAM",
    "model": "2500",
    "yearFrom": 2013,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "RAM",
    "model": "3500",
    "yearFrom": 2012,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "RAM",
    "model": "4000",
    "yearFrom": 2013,
    "yearTo": 2023,
    "sizeId": "truck",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "RAM",
    "model": "4500",
    "yearFrom": 2013,
    "yearTo": 2024,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "RAM",
    "model": "5500",
    "yearFrom": 2013,
    "yearTo": 2024,
    "sizeId": "large_truck",
    "source": "hd-truck-rule",
    "confidence": "rule-derived",
    "note": "HD, Super Duty, or 2500/3500 pattern in the size config."
  },
  {
    "make": "RAM",
    "model": "Cargo Van",
    "yearFrom": 2013,
    "yearTo": 2013,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "RAM",
    "model": "Cargo Van",
    "yearFrom": 2014,
    "yearTo": 2016,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "RAM",
    "model": "ProMaster 1500",
    "yearFrom": 2014,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "judgment-van",
    "confidence": "judgment",
    "note": "Full-size van. No van class. Proposed Large/XL Truck."
  },
  {
    "make": "RAM",
    "model": "ProMaster 2500",
    "yearFrom": 2014,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "judgment-van",
    "confidence": "judgment",
    "note": "Full-size van. No van class. Proposed Large/XL Truck."
  },
  {
    "make": "RAM",
    "model": "ProMaster 3500",
    "yearFrom": 2014,
    "yearTo": 2027,
    "sizeId": "large_truck",
    "source": "judgment-van",
    "confidence": "judgment",
    "note": "Full-size van. No van class. Proposed Large/XL Truck."
  },
  {
    "make": "RAM",
    "model": "Promaster City",
    "yearFrom": 2015,
    "yearTo": 2022,
    "sizeId": "suv",
    "source": "judgment-van",
    "confidence": "judgment",
    "note": "Compact van. No van class. Proposed Compact/Mid SUV."
  },
  {
    "make": "RAM",
    "model": "Promaster City",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-van",
    "confidence": "judgment",
    "note": "Compact van. No van class. Proposed Compact/Mid SUV."
  },
  {
    "make": "Rivian",
    "model": "EDV",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Rivian",
    "model": "R1S",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Rivian",
    "model": "R1T",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Rivian",
    "model": "R2",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Rivian",
    "model": "RCV",
    "yearFrom": 2022,
    "yearTo": 2022,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Rivian",
    "model": "RCV",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Saturn",
    "model": "Astra",
    "yearFrom": 2008,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "Aura",
    "yearFrom": 2007,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "Ion",
    "yearFrom": 2003,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "L200",
    "yearFrom": 2003,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "L300",
    "yearFrom": 2003,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "LS",
    "yearFrom": 2000,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "LS1",
    "yearFrom": 2000,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "LS2",
    "yearFrom": 2000,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "LW1",
    "yearFrom": 2000,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "LW2",
    "yearFrom": 2000,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "LW200",
    "yearFrom": 2003,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "LW300",
    "yearFrom": 2003,
    "yearTo": 2004,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "Outlook",
    "yearFrom": 2007,
    "yearTo": 2010,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Saturn",
    "model": "Relay",
    "yearFrom": 2005,
    "yearTo": 2007,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Saturn",
    "model": "SC1",
    "yearFrom": 1991,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "SC2",
    "yearFrom": 1991,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "Sky",
    "yearFrom": 2007,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "SL",
    "yearFrom": 1994,
    "yearTo": 1996,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "SL",
    "yearFrom": 1998,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "SL1",
    "yearFrom": 1991,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "SL2",
    "yearFrom": 1991,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "SL3",
    "yearFrom": 1991,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "SW1",
    "yearFrom": 1993,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "SW2",
    "yearFrom": 1993,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Saturn",
    "model": "Vue",
    "yearFrom": 2002,
    "yearTo": 2010,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "Ascent",
    "yearFrom": 2019,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-3-row",
    "confidence": "judgment",
    "note": "Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV."
  },
  {
    "make": "Subaru",
    "model": "B9 Tribeca",
    "yearFrom": 2006,
    "yearTo": 2014,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "Baja",
    "yearFrom": 2003,
    "yearTo": 2006,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "BRZ",
    "yearFrom": 2013,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Subaru",
    "model": "Crosstrek",
    "yearFrom": 2016,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "Forester",
    "yearFrom": 1998,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Subaru",
    "model": "Forester",
    "yearFrom": 2009,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "Impreza",
    "yearFrom": 1993,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Subaru",
    "model": "Justy",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Subaru",
    "model": "Justy",
    "yearFrom": 1991,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "Justy",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Subaru",
    "model": "Justy",
    "yearFrom": 1993,
    "yearTo": 1994,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "Legacy",
    "yearFrom": 1990,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Subaru",
    "model": "Loyale",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Subaru",
    "model": "Loyale",
    "yearFrom": 1991,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "Loyale",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Subaru",
    "model": "Loyale",
    "yearFrom": 1993,
    "yearTo": 1994,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "Outback",
    "yearFrom": 2005,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "Solterra",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "SVX",
    "yearFrom": 1992,
    "yearTo": 1992,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Subaru",
    "model": "SVX",
    "yearFrom": 1993,
    "yearTo": 1994,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "SVX",
    "yearFrom": 1995,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Subaru",
    "model": "Trailseeker",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "Uncharted",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "WRX",
    "yearFrom": 2015,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Subaru",
    "model": "XT",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Subaru",
    "model": "XT",
    "yearFrom": 1991,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "XT6",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Subaru",
    "model": "XT6",
    "yearFrom": 1991,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Subaru",
    "model": "XV CrossTrek",
    "yearFrom": 2012,
    "yearTo": 2015,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Suzuki",
    "model": "Aerio",
    "yearFrom": 2002,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Suzuki",
    "model": "Equator",
    "yearFrom": 2009,
    "yearTo": 2013,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Suzuki",
    "model": "Esteem",
    "yearFrom": 1995,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Suzuki",
    "model": "Forenza",
    "yearFrom": 2004,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Suzuki",
    "model": "Grand Vitara",
    "yearFrom": 1999,
    "yearTo": 2014,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Suzuki",
    "model": "Grand Vitara XL-7",
    "yearFrom": 2002,
    "yearTo": 2002,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Suzuki",
    "model": "Grand Vitara XL-7",
    "yearFrom": 2006,
    "yearTo": 2008,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Suzuki",
    "model": "Kizashi",
    "yearFrom": 2010,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Suzuki",
    "model": "Reno",
    "yearFrom": 2005,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Suzuki",
    "model": "Samurai",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Suzuki",
    "model": "Sidekick",
    "yearFrom": 1990,
    "yearTo": 1998,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Suzuki",
    "model": "Sidekick Sport",
    "yearFrom": 1990,
    "yearTo": 1998,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Suzuki",
    "model": "Swift",
    "yearFrom": 1990,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Suzuki",
    "model": "Swift",
    "yearFrom": 2004,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Suzuki",
    "model": "SX4",
    "yearFrom": 2007,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Suzuki",
    "model": "Verona",
    "yearFrom": 2004,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Suzuki",
    "model": "Vitara",
    "yearFrom": 1999,
    "yearTo": 2004,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Suzuki",
    "model": "X-90",
    "yearFrom": 1996,
    "yearTo": 1998,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Suzuki",
    "model": "XL7",
    "yearFrom": 2003,
    "yearTo": 2005,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Suzuki",
    "model": "XL7",
    "yearFrom": 2007,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Tesla",
    "model": "Cybercab",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Tesla",
    "model": "Cybertruck",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Tesla",
    "model": "Model 3",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Tesla",
    "model": "Model S",
    "yearFrom": 2012,
    "yearTo": 2026,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Tesla",
    "model": "Model X",
    "yearFrom": 2016,
    "yearTo": 2021,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Tesla",
    "model": "Model X",
    "yearFrom": 2022,
    "yearTo": 2026,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Tesla",
    "model": "Model Y",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Tesla",
    "model": "Roadster",
    "yearFrom": 2008,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Tesla",
    "model": "Semi",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Toyota",
    "model": "4Runner",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Toyota",
    "model": "86",
    "yearFrom": 2017,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Avalon",
    "yearFrom": 1995,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "bZ",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Toyota",
    "model": "bZ Woodland",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Toyota",
    "model": "bZ4X",
    "yearFrom": 2023,
    "yearTo": 2025,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Toyota",
    "model": "C-HR",
    "yearFrom": 2018,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "C-HR",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Toyota",
    "model": "Camry",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Camry Solara",
    "yearFrom": 1999,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Celica",
    "yearFrom": 1990,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Corolla",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Corolla Cross",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Toyota",
    "model": "Corolla iM",
    "yearFrom": 2017,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Corolla Matrix",
    "yearFrom": 2003,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Cressida",
    "yearFrom": 1990,
    "yearTo": 1992,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Crown",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Crown Signia",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Echo",
    "yearFrom": 2000,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "FCHV-adv",
    "yearFrom": 2009,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "FJ Cruiser",
    "yearFrom": 2007,
    "yearTo": 2014,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Toyota",
    "model": "GR Corolla",
    "yearFrom": 2023,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "GR86",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Grand Highlander",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-3-row",
    "confidence": "judgment",
    "note": "Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV."
  },
  {
    "make": "Toyota",
    "model": "Highlander",
    "yearFrom": 2001,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-3-row",
    "confidence": "judgment",
    "note": "Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV."
  },
  {
    "make": "Toyota",
    "model": "Land Cruiser",
    "yearFrom": 1990,
    "yearTo": 2021,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Toyota",
    "model": "Land Cruiser",
    "yearFrom": 2024,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Toyota",
    "model": "Mirai",
    "yearFrom": 2016,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "MR2",
    "yearFrom": 1991,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "MR2",
    "yearFrom": 2000,
    "yearTo": 2007,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Paseo",
    "yearFrom": 1992,
    "yearTo": 1999,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Pick-Up",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Toyota",
    "model": "Previa",
    "yearFrom": 1991,
    "yearTo": 1998,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Toyota",
    "model": "Prius",
    "yearFrom": 2001,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Prius C",
    "yearFrom": 2012,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Prius Prime (PHEV)",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Prius V",
    "yearFrom": 2012,
    "yearTo": 2017,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "RAV4",
    "yearFrom": 1996,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Toyota",
    "model": "RAV4 Prime (PHEV)",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Toyota",
    "model": "Scion FR-S",
    "yearFrom": 2013,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Scion iA",
    "yearFrom": 2016,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Scion iM",
    "yearFrom": 2016,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Scion iQ",
    "yearFrom": 2011,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Scion tC",
    "yearFrom": 2005,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Scion xA",
    "yearFrom": 2004,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Scion xB",
    "yearFrom": 2004,
    "yearTo": 2015,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Toyota",
    "model": "Scion xD",
    "yearFrom": 2008,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Sequoia",
    "yearFrom": 2000,
    "yearTo": 2027,
    "sizeId": "large_suv",
    "source": "full-size-suv-rule",
    "confidence": "rule-derived",
    "note": "Full-size SUV name in the size config."
  },
  {
    "make": "Toyota",
    "model": "Sienna",
    "yearFrom": 1995,
    "yearTo": 2027,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Toyota",
    "model": "Supra",
    "yearFrom": 1990,
    "yearTo": 1998,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Supra",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "T100",
    "yearFrom": 1993,
    "yearTo": 1998,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Toyota",
    "model": "Tacoma",
    "yearFrom": 1995,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "Toyota",
    "model": "Tercel",
    "yearFrom": 1990,
    "yearTo": 1999,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Tundra",
    "yearFrom": 1995,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "half-ton-rule",
    "confidence": "rule-derived",
    "note": "Half-ton or compact pickup in the size config."
  },
  {
    "make": "Toyota",
    "model": "Van",
    "yearFrom": 1991,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Toyota",
    "model": "Venza",
    "yearFrom": 2009,
    "yearTo": 2017,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Toyota",
    "model": "Venza",
    "yearFrom": 2021,
    "yearTo": 2024,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Toyota",
    "model": "Yaris",
    "yearFrom": 2007,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Toyota",
    "model": "Yaris iA",
    "yearFrom": 2017,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Arteon",
    "yearFrom": 2019,
    "yearTo": 2023,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Atlas",
    "yearFrom": 2018,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "judgment-3-row",
    "confidence": "judgment",
    "note": "Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV."
  },
  {
    "make": "Volkswagen",
    "model": "Atlas Cross Sport",
    "yearFrom": 2020,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "Beetle",
    "yearFrom": 1998,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Beetle",
    "yearFrom": 2004,
    "yearTo": 2007,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "Beetle",
    "yearFrom": 2008,
    "yearTo": 2010,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Beetle",
    "yearFrom": 2012,
    "yearTo": 2019,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Cabrio",
    "yearFrom": 1995,
    "yearTo": 2002,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "CABRIOLET",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "CC",
    "yearFrom": 2012,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "CC",
    "yearFrom": 2014,
    "yearTo": 2018,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Corrado",
    "yearFrom": 1990,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "e-Golf",
    "yearFrom": 2015,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Eos",
    "yearFrom": 2007,
    "yearTo": 2016,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Volkswagen",
    "model": "EuroVan",
    "yearFrom": 1992,
    "yearTo": 1994,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "EuroVan",
    "yearFrom": 1995,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "EuroVan",
    "yearFrom": 1996,
    "yearTo": 1996,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volkswagen",
    "model": "EuroVan",
    "yearFrom": 1997,
    "yearTo": 1999,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "EuroVan",
    "yearFrom": 2000,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "EuroVan",
    "yearFrom": 2002,
    "yearTo": 2002,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "EuroVan",
    "yearFrom": 2003,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "FOX",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "GLI",
    "yearFrom": 2008,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Golf",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Golf",
    "yearFrom": 1996,
    "yearTo": 2006,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Golf",
    "yearFrom": 2010,
    "yearTo": 2021,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Golf Alltrack",
    "yearFrom": 2017,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Golf GTI",
    "yearFrom": 2016,
    "yearTo": 2024,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Golf GTI",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Golf III",
    "yearFrom": 1991,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Golf R",
    "yearFrom": 2013,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Golf R",
    "yearFrom": 2016,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Golf R",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Golf SportWagen",
    "yearFrom": 2015,
    "yearTo": 2020,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "GTI",
    "yearFrom": 1994,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "GTI",
    "yearFrom": 2005,
    "yearTo": 2015,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Volkswagen",
    "model": "GTI",
    "yearFrom": 2025,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "ID. Buzz",
    "yearFrom": 2025,
    "yearTo": 2025,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "ID.4",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "Jetta",
    "yearFrom": 1990,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Jetta",
    "yearFrom": 2004,
    "yearTo": 2007,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "Jetta",
    "yearFrom": 2008,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Jetta GLI",
    "yearFrom": 2021,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Jetta SportWagen",
    "yearFrom": 2009,
    "yearTo": 2014,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Jetta Wagon",
    "yearFrom": 2001,
    "yearTo": 2001,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Jetta Wagon",
    "yearFrom": 2002,
    "yearTo": 2002,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "Jetta Wagon",
    "yearFrom": 2003,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Jetta Wagon",
    "yearFrom": 2004,
    "yearTo": 2006,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "Passat",
    "yearFrom": 1990,
    "yearTo": 2003,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Passat",
    "yearFrom": 2004,
    "yearTo": 2007,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "Passat",
    "yearFrom": 2008,
    "yearTo": 2022,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Phaeton",
    "yearFrom": 2004,
    "yearTo": 2006,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "R32",
    "yearFrom": 2004,
    "yearTo": 2004,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "R32",
    "yearFrom": 2008,
    "yearTo": 2008,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Rabbit",
    "yearFrom": 2006,
    "yearTo": 2007,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "Rabbit",
    "yearFrom": 2008,
    "yearTo": 2009,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volkswagen",
    "model": "Routan",
    "yearFrom": 2009,
    "yearTo": 2014,
    "sizeId": "minivan",
    "source": "minivan-rule",
    "confidence": "rule-derived",
    "note": "Minivan name in the size config."
  },
  {
    "make": "Volkswagen",
    "model": "Taos",
    "yearFrom": 2022,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "Tiguan",
    "yearFrom": 2009,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "Tiguan Limited",
    "yearFrom": 2018,
    "yearTo": 2018,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "Touareg",
    "yearFrom": 2004,
    "yearTo": 2018,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volkswagen",
    "model": "Vanagon",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "240 Series",
    "yearFrom": 1990,
    "yearTo": 1993,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "740 Series",
    "yearFrom": 1990,
    "yearTo": 1992,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "760 Series",
    "yearFrom": 1990,
    "yearTo": 1990,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "780 Series",
    "yearFrom": 1990,
    "yearTo": 1991,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "850 Series",
    "yearFrom": 1993,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "940 Series",
    "yearFrom": 1991,
    "yearTo": 1995,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "960 Series",
    "yearFrom": 1991,
    "yearTo": 1997,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "ACL",
    "yearFrom": 1990,
    "yearTo": 2001,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "C30",
    "yearFrom": 2007,
    "yearTo": 2013,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "C40",
    "yearFrom": 2022,
    "yearTo": 2024,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "C70",
    "yearFrom": 1998,
    "yearTo": 2004,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "C70",
    "yearFrom": 2006,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "C70",
    "yearFrom": 2012,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "C70 / C30",
    "yearFrom": 2012,
    "yearTo": 2012,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "Cab Behind Engine",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "Cab Over Engine HT",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "Cab Over Engine LT",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "CACL",
    "yearFrom": 1990,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "CNE",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "CNR",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "CWG",
    "yearFrom": 1990,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "EC40",
    "yearFrom": 2025,
    "yearTo": 2026,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "EX30",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "EX30 CC",
    "yearFrom": 2026,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "EX40",
    "yearFrom": 2025,
    "yearTo": 2026,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "EX60",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "EX90",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "F12 w/F7 Cab",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "F6 w/F7 Cab",
    "yearFrom": 1990,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "FE",
    "yearFrom": 1990,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "FM10",
    "yearFrom": 2002,
    "yearTo": 2011,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "FM10",
    "yearFrom": 2013,
    "yearTo": 2017,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "FML",
    "yearFrom": 1997,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "NE",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "NE42",
    "yearFrom": 1997,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "NE64",
    "yearFrom": 1997,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "NR",
    "yearFrom": 1990,
    "yearTo": 1996,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "NR64",
    "yearFrom": 1997,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "S40",
    "yearFrom": 1999,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "S40",
    "yearFrom": 2006,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "S60",
    "yearFrom": 2001,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "S60",
    "yearFrom": 2006,
    "yearTo": 2009,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "S60",
    "yearFrom": 2011,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "S60",
    "yearFrom": 2012,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "S60",
    "yearFrom": 2014,
    "yearTo": 2018,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "S60",
    "yearFrom": 2019,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "S60CC",
    "yearFrom": 2016,
    "yearTo": 2018,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "S70",
    "yearFrom": 1998,
    "yearTo": 2000,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "S80",
    "yearFrom": 1999,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "S80",
    "yearFrom": 2006,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "S80",
    "yearFrom": 2012,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "S80",
    "yearFrom": 2014,
    "yearTo": 2016,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "S90",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "S90",
    "yearFrom": 2017,
    "yearTo": 2027,
    "sizeId": "car",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Volvo",
    "model": "V40",
    "yearFrom": 2000,
    "yearTo": 2004,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "V50",
    "yearFrom": 2005,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Volvo",
    "model": "V60",
    "yearFrom": 2015,
    "yearTo": 2018,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "V60",
    "yearFrom": 2019,
    "yearTo": 2025,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "V60CC",
    "yearFrom": 2015,
    "yearTo": 2026,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "V70",
    "yearFrom": 1998,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "V70",
    "yearFrom": 2006,
    "yearTo": 2010,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "V90",
    "yearFrom": 1998,
    "yearTo": 1998,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "V90",
    "yearFrom": 2017,
    "yearTo": 2018,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "V90",
    "yearFrom": 2019,
    "yearTo": 2021,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "V90CC",
    "yearFrom": 2017,
    "yearTo": 2026,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "VAH",
    "yearFrom": 2012,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "VHD",
    "yearFrom": 2001,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "VN",
    "yearFrom": 1997,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "VNC",
    "yearFrom": 1997,
    "yearTo": 2000,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "VNL",
    "yearFrom": 1997,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "VNL (4)",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "VNM",
    "yearFrom": 1997,
    "yearTo": 2024,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "VNR",
    "yearFrom": 2013,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "VNR (4)",
    "yearFrom": 2025,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "VNX",
    "yearFrom": 2013,
    "yearTo": 2024,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "VNX (4)",
    "yearFrom": 2027,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "VS",
    "yearFrom": 2019,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "VT",
    "yearFrom": 2005,
    "yearTo": 2017,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "VT",
    "yearFrom": 2019,
    "yearTo": 2027,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "WAH",
    "yearFrom": 1990,
    "yearTo": 2002,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "WCA",
    "yearFrom": 1990,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "WG",
    "yearFrom": 1990,
    "yearTo": 2001,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "WHEB",
    "yearFrom": 1990,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "WHL",
    "yearFrom": 1990,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "WHLB",
    "yearFrom": 1990,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "WHR",
    "yearFrom": 1990,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "WIA",
    "yearFrom": 1990,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "WX",
    "yearFrom": 1990,
    "yearTo": 2003,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "WXLL",
    "yearFrom": 1990,
    "yearTo": 2003,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "WXLM",
    "yearFrom": 1990,
    "yearTo": 1999,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "WXR",
    "yearFrom": 1990,
    "yearTo": 2003,
    "sizeId": "truck",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA truck with no HD override. Confirm if this is a heavier truck."
  },
  {
    "make": "Volvo",
    "model": "XC40",
    "yearFrom": 2019,
    "yearTo": 2026,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "XC60",
    "yearFrom": 2010,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "XC70",
    "yearFrom": 2004,
    "yearTo": 2005,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "XC70",
    "yearFrom": 2006,
    "yearTo": 2011,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "XC70",
    "yearFrom": 2012,
    "yearTo": 2013,
    "sizeId": "car",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA passenger car with no size override."
  },
  {
    "make": "Volvo",
    "model": "XC70",
    "yearFrom": 2014,
    "yearTo": 2016,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  },
  {
    "make": "Volvo",
    "model": "XC90",
    "yearFrom": 2003,
    "yearTo": 2014,
    "sizeId": "suv",
    "source": "nhtsa-type-smoothed",
    "confidence": "rule-derived",
    "note": "NHTSA vehicle type disagreed for a short span. Kept the class used in most years."
  },
  {
    "make": "Volvo",
    "model": "XC90",
    "yearFrom": 2016,
    "yearTo": 2027,
    "sizeId": "suv",
    "source": "nhtsa-vehicle-type",
    "confidence": "rule-derived",
    "note": "NHTSA multipurpose vehicle with no full-size or minivan override."
  }
];
