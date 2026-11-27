// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IModelRegistry {
    struct Model {
        bytes32 id;
        string name;
        address owner;
        uint64 createdAt;
        uint32 versionCount;
    }

    struct Version {
        uint32 number;
        uint32 parent;
        string label;
        bytes32 artifactHash;
        bytes32 metadataHash;
        string cid;
        address publisher;
        uint64 timestamp;
    }

    event ModelRegistered(bytes32 indexed modelId, address indexed owner, string name, uint32 versionNumber);
    event VersionRegistered(
        bytes32 indexed modelId,
        uint32 indexed versionNumber,
        uint32 parentVersion,
        string label,
        bytes32 artifactHash,
        bytes32 metadataHash,
        string cid
    );
    event VerificationAttested(
        bytes32 indexed modelId,
        uint32 indexed versionNumber,
        address indexed verifier,
        bytes32 computedHash,
        bytes32 registeredHash,
        bool matches,
        uint64 timestamp
    );

    function computeModelId(address owner, string calldata name) external pure returns (bytes32);
    function registerModel(
        string calldata name,
        string calldata label,
        bytes32 artifactHash,
        bytes32 metadataHash,
        string calldata cid
    ) external returns (bytes32 modelId);
    function registerVersion(
        bytes32 modelId,
        uint32 parentVersion,
        string calldata label,
        bytes32 artifactHash,
        bytes32 metadataHash,
        string calldata cid
    ) external;
    function getModel(bytes32 modelId) external view returns (Model memory);
    function getVersion(bytes32 modelId, uint32 versionNumber) external view returns (Version memory);
    function getVersionHistory(bytes32 modelId) external view returns (Version[] memory);
    function verifyModel(bytes32 modelId, uint32 versionNumber)
        external
        view
        returns (
            bytes32 artifactHash,
            bytes32 metadataHash,
            string memory cid,
            address owner,
            uint32 resolvedVersion
        );
    function attestVerification(bytes32 modelId, uint32 versionNumber, bytes32 computedHash) external;
    function modelCount() external view returns (uint256);
    function listModelIds(uint256 offset, uint256 limit) external view returns (bytes32[] memory ids);
}
