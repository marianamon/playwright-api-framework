
export const audienceSchema = {
    type: "object",
    required: ["content"],
    properties: {
      content: {
        type: "object",
        required: [
          "id",
          "advertiserId",
          "clientId",
          "folder",
          "agencyId",
          "matchingPartnerId",
          "audienceName",
          "size",
          "householdsNumber",
          "addressableSize",
          "duplicateSize",
          "taxonomyMode",
          "status",
          "refreshStatus",
          "derivedStatus",
          "pushStatus",
          "pushingToAmp",
          "pushingToPlaning",
          "createdBy",
          "updatedBy",
          "audienceSyndications",
          "createdDate",
          "updatedDate",
          "refreshedDate",
          "version",
          "refreshed",
          "refreshable",
          "cloneable",
          "usage",
          "aggregations",
          "editable",
          "pushHistory",
          "planningPushHistory",
          "inLineEditable",
          "deletable",
          "mergeable",
          "syndicable",
          "reportable",
          "geoReportable",
          "personaDashboardReportable",
          "personaDashboardStatus",
          "description",
          "starred",
          "lookALikeEnabled",
          "exportable",
          "tag",
          "audienceSet",
          "cart",
          "setOrder",
          "marketBriefId",
          "type"
        ],
        properties: {
          id: { type: "number" },
          advertiserId: { type: "string" },
          clientId: { type: "string" },
  
          folder: {
            type: "object",
            required: ["id", "name", "isPublicAccess", "publicAccess"],
            properties: {
              id: { type: "number" },
              name: { type: "string" },
              isPublicAccess: { type: "boolean" },
              publicAccess: { type: "boolean" }
            }
          },
  
          agencyId: { type: "number" },
          matchingPartnerId: { type: "number" },
          audienceName: { type: "string" },
          size: { type: "number" },
          householdsNumber: { type: "number" },
  
          addressableSize: {
            type: "object",
            required: ["individualsCount", "householdsCount"],
            properties: {
              individualsCount: { type: "number" },
              householdsCount: { type: "number" }
            }
          },
  
          duplicateSize: { type: "number" },
          taxonomyMode: { type: "string" },
          status: { type: "string" },
          refreshStatus: { type: "string" },
          derivedStatus: { type: "string" },
          pushStatus: { type: "string" },
          pushingToAmp: { type: "boolean" },
          pushingToPlaning: { type: "boolean" },
          createdBy: { type: "string" },
          updatedBy: { type: "string" },
  
          audienceSyndications: {
            type: "array",
            items: {
              type: "object",
              required: [
                "id",
                "audienceId",
                "matchingPartnerId",
                "startDate",
                "endDate",
                "note",
                "syndicationPlatforms",
                "createdDate",
                "updatedDate",
                "submittedBy",
                "status",
                "duidCode"
              ],
              properties: {
                id: { type: "number" },
                audienceId: { type: "number" },
                matchingPartnerId: { type: "number" },
                startDate: { type: "string" },
                endDate: { type: "string" },
                note: { type: "string" },
                submittedBy: { type: "string" },
                status: { type: "string" },
                duidCode: { type: "string" },
  
                syndicationPlatforms: {
                  type: "array",
                  items: {
                    type: "object",
                    required: [
                      "id",
                      "platformName",
                      "estimatedMatch",
                      "seatId",
                      "clientId",
                      "contactName",
                      "contactEmail"
                    ],
                    properties: {
                      id: { type: "number" },
                      platformName: { type: "string" },
                      estimatedMatch: { type: "number" },
                      seatId: { type: "string" },
                      clientId: { type: "string" },
                      contactName: { type: "string" },
                      contactEmail: { type: "string" }
                    }
                  }
                },
  
                createdDate: { type: "string" },
                updatedDate: { type: "string" }
              }
            }
          },
  
          createdDate: { type: "string" },
          updatedDate: { type: "string" },
          refreshedDate: { type: "string" },
          version: { type: "number" },
          refreshed: { type: "boolean" },
          refreshable: { type: "boolean" },
          cloneable: { type: "boolean" },
  
          usage: {
            type: "array",
            items: { type: "string" }
          },
  
          aggregations: {
            type: "array",
            items: {
              type: "object",
              required: ["name", "field", "function", "value"],
              properties: {
                name: { type: "string" },
                field: { type: "string" },
                function: { type: "string" },
                value: { type: "string" }
              }
            }
          },
  
          editable: { type: "boolean" },
  
          pushHistory: {
            type: "array",
            items: {
              type: "object",
              required: ["id", "date", "size", "bucket", "folder"],
              properties: {
                id: { type: "string" },
                date: { type: "string" },
                size: { type: "number" },
                bucket: { type: "string" },
                folder: { type: "string" }
              }
            }
          },
  
          planningPushHistory: {
            type: "array",
            items: {
              type: "object",
              required: ["id", "date", "size", "bucket", "folder"],
              properties: {
                id: { type: "string" },
                date: { type: "string" },
                size: { type: "number" },
                bucket: { type: "string" },
                folder: { type: "string" }
              }
            }
          },
  
          inLineEditable: { type: "boolean" },
          deletable: { type: "boolean" },
          mergeable: { type: "boolean" },
          syndicable: { type: "boolean" },
          reportable: { type: "boolean" },
          geoReportable: { type: "boolean" },
          personaDashboardReportable: { type: "boolean" },
          personaDashboardStatus: { type: "string" },
          description: { type: "string" },
          starred: { type: "boolean" },
          lookALikeEnabled: { type: "boolean" },
  
          exportable: {
            type: "object",
            required: ["toAmp", "toPlanning"],
            properties: {
              toAmp: { type: "boolean" },
              toPlanning: { type: "boolean" }
            }
          },
  
          tag: { type: "string" },
  
          audienceSet: {
            type: "object",
            required: ["id", "matchingPartnerId", "clientId", "folderId", "name"],
            properties: {
              id: { type: "number" },
              matchingPartnerId: { type: "number" },
              clientId: { type: "string" },
              folderId: { type: "number" },
              name: { type: "string" }
            }
          },
  
          cart: {
            type: "object",
            required: ["id", "cartAttributes"],
            properties: {
              id: { type: "number" },
              cartAttributes: {
                type: "array",
                items: {
                  type: "object",
                  required: [
                    "id",
                    "type",
                    "datasetName",
                    "addedTimestamp",
                    "sortOrder",
                    "lowerBound",
                    "upperBound",
                    "nodeId",
                    "slider"
                  ],
                  properties: {
                    id: { type: "number" },
                    type: { type: "string" },
                    datasetName: { type: "string" },
                    addedTimestamp: { type: "number" },
                    sortOrder: { type: "number" },
                    lowerBound: { type: "number" },
                    upperBound: { type: "number" },
                    nodeId: { type: "number" },
                    slider: { type: "boolean" },
  
                    otsAttribute: {
                      type: "object",
                      nullable: true,
                      required: [
                        "id",
                        "attributeId",
                        "datasetName",
                        "path",
                        "minSize",
                        "maxSize",
                        "status"
                      ],
                      properties: {
                        id: { type: "number" },
                        attributeId: { type: "string" },
                        datasetName: { type: "string" },
                        path: { type: "string" },
                        minSize: { type: "number" },
                        maxSize: { type: "number" },
                        status: { type: "string" },
                        insight: {
                          type: "array",
                          items: {
                            type: "object",
                            additionalProperties: true
                          }
                        }
                      }
                    },
  
                    taxonomyAttribute: {
                      type: "object",
                      nullable: true,
                      required: ["taxonomyAttributeId"],
                      properties: {
                        taxonomyAttributeId: { type: "number" }
                      }
                    }
                  }
                }
              }
            }
          },
  
          setOrder: { type: "number" },
          marketBriefId: { type: "string" },
          type: { type: "string" }
        }
      }
    }
  };
  