// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract OliveTraceability {

    enum BatchStatus { Recolte, PresseAuMoulin, Certifie, MisEnVente }

    struct OliveBatch { // structure de BD
        uint256 id;
        string  variety;        // ex: Oueslati, Chemlali
        string  region;         // ex: Kairouan, Monastir
        uint256 harvestDate;    // Unix timestamp
        address farmer;         // address of the farmer (Agriculteur)
        string  millDetails;    // pressing details added by the mill
        uint256 acidityRate;    // acidity * 100 (e.g. 20 = 0.20%)
        bool    aciditySet;     // true once acidity is recorded (immutable after)
        address mill;           // address of the mill (Moulinier)
        BatchStatus status;
        uint256 certifiedDate;  // timestamp when certified
        string  qualityGrade;   // "Extra Vierge", "Vierge", "Lampante"
    }

    address public owner;
    address public authorizedLab;   // only this address can set acidity

    uint256 private nextBatchId = 1;

    mapping(uint256 => OliveBatch) private batches;
    uint256[] private batchIds;

    event BatchCreated(uint256 indexed batchId, address indexed farmer, string variety, string region);
    event BatchPressed(uint256 indexed batchId, address indexed mill, string details);
    event BatchCertified(uint256 indexed batchId, uint256 acidityRate, string qualityGrade);
    event BatchOnSale(uint256 indexed batchId);

    modifier onlyOwner() {
        require(msg.sender == owner, "Seul le proprietaire peut effectuer cette action");
        _;
    }

    modifier onlyAuthorizedLab() {
        require(msg.sender == authorizedLab, "Seul le laboratoire agree peut certifier l'acidite");
        _;
    }

    modifier batchExists(uint256 _batchId) {
        require(batches[_batchId].id != 0, "Lot introuvable");
        _;
    }

    constructor(address _authorizedLab) {
        owner = msg.sender;
        authorizedLab = _authorizedLab;
    }

    // ─── Step 1 : Farmer registers a harvest ─────────────────────────────────
    function registerHarvest(
        string memory _variety,   //hthom input
        string memory _region,
        uint256 _harvestDate
    ) public returns (uint256) {
        uint256 batchId = nextBatchId++;

        batches[batchId] = OliveBatch({
            id:            batchId,
            variety:       _variety,
            region:        _region,
            harvestDate:   _harvestDate,
            farmer:        msg.sender,
            millDetails:   "",
            acidityRate:   0,
            aciditySet:    false,
            mill:          address(0),
            status:        BatchStatus.Recolte,
            certifiedDate: 0,
            qualityGrade:  ""
        });

        batchIds.push(batchId);
        emit BatchCreated(batchId, msg.sender, _variety, _region);
        return batchId;
    }

    // ─── Step 2 : Mill records pressing details ───────────────────────────────
    function recordPressing(
        uint256 _batchId,
        string memory _millDetails
    ) public batchExists(_batchId) {
        OliveBatch storage batch = batches[_batchId];
        require(batch.status == BatchStatus.Recolte, "Le lot doit etre dans l'etat Recolte");

        batch.millDetails = _millDetails;
        batch.mill        = msg.sender;
        batch.status      = BatchStatus.PresseAuMoulin;

        emit BatchPressed(_batchId, msg.sender, _millDetails);
    }

    // ─── Step 3 : Authorized lab certifies acidity (IMMUTABLE once set) ───────
    function certifyAcidity(
        uint256 _batchId,
        uint256 _acidityRate  // pass as integer × 100, e.g. 20 for 0.20%
    ) public onlyAuthorizedLab batchExists(_batchId) {
        OliveBatch storage batch = batches[_batchId];
        require(batch.status == BatchStatus.PresseAuMoulin, "Le lot doit etre dans l'etat Presse au moulin");
        require(!batch.aciditySet, "Le taux d'acidite est deja enregistre et immuable");

        batch.acidityRate   = _acidityRate;
        batch.aciditySet    = true;
        batch.certifiedDate = block.timestamp;
        batch.status        = BatchStatus.Certifie;

        // Determine quality grade based on acidity
        if (_acidityRate <= 80) {         // <= 0.8%
            batch.qualityGrade = "Extra Vierge";
        } else if (_acidityRate <= 200) { // <= 2.0%
            batch.qualityGrade = "Vierge";
        } else {
            batch.qualityGrade = "Lampante";
        }

        emit BatchCertified(_batchId, _acidityRate, batch.qualityGrade);
    }

    // ─── Step 4 : Put on sale ─────────────────────────────────────────────────
    function putOnSale(uint256 _batchId) public batchExists(_batchId) {
        OliveBatch storage batch = batches[_batchId];
        require(batch.status == BatchStatus.Certifie, "Le lot doit etre certifie avant la mise en vente");
        require(
            msg.sender == batch.farmer || msg.sender == batch.mill || msg.sender == owner,
            "Action non autorisee"
        );

        batch.status = BatchStatus.MisEnVente;
        emit BatchOnSale(_batchId);
    }

    // ─── Read : get batch info — part 1 (identity & farm data) ──────────────
    function getBatchPart1(uint256 _batchId) public view batchExists(_batchId)
        returns (
            uint256 id,
            string memory variety,
            string memory region,
            uint256 harvestDate,
            address farmer,
            uint8 status
        )
    {
        OliveBatch storage b = batches[_batchId];
        return (
            b.id,
            b.variety,
            b.region,
            b.harvestDate,
            b.farmer,
            uint8(b.status)
        );
    }

    // ─── Read : get batch info — part 2 (mill, lab & quality data) ───────────
    function getBatchPart2(uint256 _batchId) public view batchExists(_batchId)
        returns (
            string memory millDetails,
            uint256 acidityRate,
            bool aciditySet,
            address mill,
            uint256 certifiedDate,
            string memory qualityGrade
        )
    {
        OliveBatch storage b = batches[_batchId];
        return (
            b.millDetails,
            b.acidityRate,
            b.aciditySet,
            b.mill,
            b.certifiedDate,
            b.qualityGrade
        );
    }

    // ─── Read : get all batch IDs ─────────────────────────────────────────────
    function getAllBatchIds() public view returns (uint256[] memory) {
        return batchIds;
    }

    // ─── Admin : update authorized lab ────────────────────────────────────────
    function setAuthorizedLab(address _newLab) public onlyOwner {
        authorizedLab = _newLab;
    }

    // ─── Read : get status as string ──────────────────────────────────────────
    function getStatusString(uint256 _batchId) public view batchExists(_batchId)
        returns (string memory)
    {
        BatchStatus s = batches[_batchId].status;
        if (s == BatchStatus.Recolte)        return "Recolte";
        if (s == BatchStatus.PresseAuMoulin) return "Presse au moulin";
        if (s == BatchStatus.Certifie)       return "Certifie";
        if (s == BatchStatus.MisEnVente)     return "Mis en vente";
        return "Inconnu";
    }
}
