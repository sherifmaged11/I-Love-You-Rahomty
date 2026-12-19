
export const continents = {
    Africa: [
        'DZA', 'AGO', 'BEN', 'BWA', 'BFA', 'BDI',
        'CPV', 'CMR', 'CAF', 'TCD', 'COM', 'COG',
        'COD', 'CIV', 'DJI', 'EGY', 'GNQ', 'ERI',
        'SWZ', 'ETH', 'GAB', 'GMB', 'GHA', 'GIN',
        'GNB', 'KEN', 'LSO', 'LBR', 'LBY', 'MDG',
        'MWI', 'MLI', 'MRT', 'MUS', 'MAR', 'MOZ',
        'NAM', 'NER', 'NGA', 'RWA', 'STP', 'SEN',
        'SYC', 'SLE', 'SOM', 'ZAF', 'SSD', 'SDN',
        'TZA', 'TGO', 'TUN', 'UGA', 'ZMB', 'ZWE'
    ],

    Asia: [
        'AFG', 'ARM', 'AZE', 'BHR', 'BGD', 'BTN',
        'BRN', 'KHM', 'CHN', 'CYP', 'GEO', 'IND',
        'IDN', 'IRN', 'IRQ', 'ISR', 'JPN', 'JOR',
        'KAZ', 'KWT', 'KGZ', 'LAO', 'LBN', 'MYS',
        'MDV', 'MNG', 'MMR', 'NPL', 'PRK', 'OMN',
        'PAK', 'PSE', 'PHL', 'QAT', 'SAU', 'SGP',
        'KOR', 'LKA', 'SYR', 'TWN', 'TJK', 'THA',
        'TLS', 'TUR', 'TKM', 'ARE', 'UZB', 'VNM',
        'YEM'
    ],

    Europe: [
        'ALB', 'AND', 'AUT', 'BLR', 'BEL', 'BIH',
        'BGR', 'HRV', 'CZE', 'DNK', 'EST', 'FIN',
        'FRA', 'DEU', 'GRC', 'HUN', 'ISL', 'IRL',
        'ITA', 'LVA', 'LIE', 'LTU', 'LUX', 'MLT',
        'MDA', 'MCO', 'MNE', 'NLD', 'MKD', 'NOR',
        'POL', 'PRT', 'ROU', 'RUS', 'SMR', 'SRB',
        'SVK', 'SVN', 'ESP', 'SWE', 'CHE', 'UKR',
        'GBR', 'VAT'
    ],

    NorthAmerica: [
        'ATG', 'BHS', 'BRB', 'BLZ', 'CAN', 'CRI',
        'CUB', 'DMA', 'DOM', 'SLV', 'GRD', 'GTM',
        'HTI', 'HND', 'JAM', 'MEX', 'NIC', 'PAN',
        'KNA', 'LCA', 'VCT', 'TTO', 'USA'
    ],

    SouthAmerica: [
        'ARG', 'BOL', 'BRA', 'CHL', 'COL', 'ECU',
        'GUY', 'PRY', 'PER', 'SUR', 'URY', 'VEN'
    ],

    Oceania: [
        'AUS', 'FJI', 'KIR', 'MHL', 'FSM', 'NRU',
        'NZL', 'PLW', 'PNG', 'WSM', 'SLB', 'TON',
        'TUV', 'VUT'
    ],

    Antarctica: [
        'ATA'
    ]
};

export function getContinent(countryCode) {
    if (!countryCode) return null;

    const code = countryCode.toUpperCase().trim();

    for (const [continent, countries] of Object.entries(continents)) {
        if (countries.includes(code)) {
            return continent;
        }
    }

    return null;
}

export function getCountriesByContinent(continentName) {
    return continents[continentName] || [];
}
