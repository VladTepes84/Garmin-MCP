// Garmin Connect Personal API 1.0.0 (public Swagger checked 2026-12-07).
export const catalog = {
  "activity_types": {
    "path": "/activity-service/activity/activityTypes/simple",
    "params": [],
    "limitDays": 28,
    "schema": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/SimpleActivityTypeDTO"
      }
    }
  },
  "activity_detail": {
    "path": "/activity-service/activity/{activityId}",
    "params": [
      [
        "activityId",
        "path",
        "int64",
        true
      ]
    ],
    "limitDays": 28,
    "schema": {
      "$ref": "#/components/schemas/ActivitySummaryDTO"
    }
  },
  "activity_workouts": {
    "path": "/activity-service/activity/{activityId}/workouts",
    "params": [
      [
        "activityId",
        "path",
        "int64",
        true
      ]
    ],
    "limitDays": 28,
    "schema": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/ActivityWorkoutDTO"
      }
    }
  },
  "activity_search": {
    "path": "/activitylist-service/activities/search/activities",
    "params": [
      [
        "start",
        "query",
        "int32",
        false
      ],
      [
        "limit",
        "query",
        "int32",
        false
      ],
      [
        "favorite",
        "query",
        "int32",
        false
      ],
      [
        "sortOrder",
        "query",
        "string",
        false
      ],
      [
        "excludeChildren",
        "query",
        "boolean",
        false
      ],
      [
        "sortBy",
        "query",
        "string",
        false
      ],
      [
        "activityType",
        "query",
        "string",
        false
      ],
      [
        "activitySubType",
        "query",
        "string",
        false
      ],
      [
        "eventType",
        "query",
        "string",
        false
      ],
      [
        "minDistance",
        "query",
        "int64",
        false
      ],
      [
        "maxDistance",
        "query",
        "int64",
        false
      ],
      [
        "minDuration",
        "query",
        "int64",
        false
      ],
      [
        "maxDuration",
        "query",
        "int64",
        false
      ],
      [
        "minElevation",
        "query",
        "int64",
        false
      ],
      [
        "maxElevation",
        "query",
        "int64",
        false
      ],
      [
        "startDate",
        "query",
        "date",
        false
      ],
      [
        "endDate",
        "query",
        "date",
        false
      ],
      [
        "lowerMaxDepth",
        "query",
        "int64",
        false
      ],
      [
        "upperMaxDepth",
        "query",
        "int64",
        false
      ],
      [
        "decoDive",
        "query",
        "boolean",
        false
      ],
      [
        "minElapsedDuration",
        "query",
        "int64",
        false
      ],
      [
        "maxElapsedDuration",
        "query",
        "int64",
        false
      ],
      [
        "minBottomTime",
        "query",
        "int64",
        false
      ],
      [
        "maxBottomTime",
        "query",
        "int64",
        false
      ],
      [
        "minAvgPower",
        "query",
        "int64",
        false
      ],
      [
        "excludedActivitySubType",
        "query",
        "array",
        false
      ],
      [
        "requiredField",
        "query",
        "array",
        false
      ]
    ],
    "limitDays": 28,
    "schema": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/SummarizedActivityDTO"
      }
    }
  },
  "heart_rate_zones": {
    "path": "/biometric-service/heartRateZones/v2",
    "params": [
      [
        "generateDefaults",
        "query",
        "boolean",
        false
      ]
    ],
    "limitDays": 28,
    "schema": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/HeartRateZonesDTO"
      }
    }
  },
  "activity_original": {
    "path": "/download-service/files/activity/{activityId}",
    "params": [
      [
        "activityId",
        "path",
        "int64",
        true
      ]
    ],
    "limitDays": 28,
    "schema": null
  },
  "fitness_age": {
    "path": "/fitnessage-service/fitnessage/v2/{calendarDate}",
    "params": [
      [
        "calendarDate",
        "path",
        "date",
        true
      ],
      [
        "fullHistoryScan",
        "query",
        "boolean",
        false
      ]
    ],
    "limitDays": 28,
    "schema": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/FitnessAgeDTO"
      }
    }
  },
  "weight_goals": {
    "path": "/goal-service/goal/user/effective/weightgoal/{startDate}/{endDate}",
    "params": [
      [
        "startDate",
        "path",
        "date",
        true
      ],
      [
        "endDate",
        "path",
        "date",
        true
      ]
    ],
    "limitDays": 28,
    "schema": {
      "$ref": "#/components/schemas/UserGoalsRangeDTO"
    }
  },
  "hrv_day": {
    "path": "/hrv-service/hrv/{calendarDate}",
    "params": [
      [
        "calendarDate",
        "path",
        "date",
        true
      ]
    ],
    "limitDays": 28,
    "schema": {
      "$ref": "#/components/schemas/HrvChartDTO"
    }
  },
  "hrv_range": {
    "path": "/hrv-service/hrv/daily/{fromDate}/{toDate}",
    "params": [
      [
        "fromDate",
        "path",
        "date",
        true
      ],
      [
        "toDate",
        "path",
        "date",
        true
      ]
    ],
    "limitDays": 28,
    "schema": {
      "$ref": "#/components/schemas/HrvDailySummaryDTO"
    }
  },
  "vo2_max": {
    "path": "/metrics-service/metrics/maxmet/daily/{startDate}/{endDate}",
    "params": [
      [
        "startDate",
        "path",
        "date",
        true
      ],
      [
        "endDate",
        "path",
        "date",
        true
      ],
      [
        "sport",
        "query",
        "array",
        false
      ]
    ],
    "limitDays": 28,
    "schema": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/MaxMetDTO"
      }
    }
  },
  "nutrition": {
    "path": "/nutrition-service/food/logs/{date}",
    "params": [
      [
        "includeGoals",
        "query",
        "boolean",
        false
      ],
      [
        "includeNutrition",
        "query",
        "boolean",
        false
      ],
      [
        "mealId",
        "query",
        "int64",
        false
      ],
      [
        "date",
        "path",
        "date",
        true
      ]
    ],
    "limitDays": 28,
    "schema": {
      "$ref": "#/components/schemas/DailyNutritionSummaryDTO"
    }
  },
  "cycle_summary": {
    "path": "/periodichealth-service/menstrualcycle/summary/{calendarDate}",
    "params": [
      [
        "calendarDate",
        "path",
        "date",
        true
      ]
    ],
    "limitDays": 28,
    "schema": {
      "$ref": "#/components/schemas/MenstrualCycleSummaryDTO"
    }
  },
  "cycle_day": {
    "path": "/periodichealth-service/menstrualcycle/dayview/{calendarDate}",
    "params": [
      [
        "calendarDate",
        "path",
        "date",
        true
      ],
      [
        "todayDate",
        "query",
        "date",
        false
      ],
      [
        "reducedResponse",
        "query",
        "boolean",
        false
      ],
      [
        "skipbm",
        "query",
        "boolean",
        false
      ],
      [
        "includeAnalysis",
        "query",
        "boolean",
        false
      ]
    ],
    "limitDays": 28,
    "schema": {
      "$ref": "#/components/schemas/DetailedMenstrualCycleDayDTO"
    }
  },
  "sleep_day": {
    "path": "/sleep-service/sleep/dailySleep",
    "params": [
      [
        "date",
        "query",
        "date",
        true
      ]
    ],
    "limitDays": 28,
    "schema": {
      "$ref": "#/components/schemas/DailySleepDTO"
    }
  },
  "sleep_range": {
    "path": "/sleep-service/sleep/dailySleepSummariesByDate",
    "params": [
      [
        "startDate",
        "query",
        "date",
        true
      ],
      [
        "endDate",
        "query",
        "date",
        true
      ]
    ],
    "limitDays": 31,
    "schema": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/DailySleepDTO"
      }
    }
  },
  "profile_settings": {
    "path": "/userprofile-service/userprofile/settings",
    "params": [],
    "limitDays": 28,
    "schema": {
      "$ref": "#/components/schemas/UserSettingsDTO"
    }
  },
  "hydration": {
    "path": "/usersummary-service/stats/hydration/daily/{startDate}/{endDate}",
    "params": [
      [
        "startDate",
        "path",
        "date",
        true
      ],
      [
        "endDate",
        "path",
        "date",
        true
      ]
    ],
    "limitDays": 31,
    "schema": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/UserDailyHydrationDTO"
      }
    }
  },
  "steps": {
    "path": "/usersummary-service/stats/steps/daily/{startDate}/{endDate}",
    "params": [
      [
        "startDate",
        "path",
        "date",
        true
      ],
      [
        "endDate",
        "path",
        "date",
        true
      ]
    ],
    "limitDays": 28,
    "schema": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/StepsDailyStatDTO"
      }
    }
  },
  "stress": {
    "path": "/usersummary-service/stats/stress/daily/{startDate}/{endDate}",
    "params": [
      [
        "startDate",
        "path",
        "date",
        true
      ],
      [
        "endDate",
        "path",
        "date",
        true
      ]
    ],
    "limitDays": 28,
    "schema": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/MultiValueWellnessChartItemDTO"
      }
    }
  },
  "daily_summary": {
    "path": "/usersummary-service/usersummary/daily",
    "params": [
      [
        "calendarDate",
        "query",
        "date",
        true
      ]
    ],
    "limitDays": 28,
    "schema": {
      "$ref": "#/components/schemas/UserDailySummaryDto"
    }
  },
  "daily_summaries": {
    "path": "/usersummary-service/v2/dailysummaries",
    "params": [
      [
        "startDate",
        "query",
        "date",
        true
      ],
      [
        "endDate",
        "query",
        "date",
        true
      ]
    ],
    "limitDays": 365,
    "schema": {
      "$ref": "#/components/schemas/ApiDocumentListUserDailySummaryV2DTO"
    }
  },
  "weight_all": {
    "path": "/weight-service/weight/all/{startDate}/{endDate}",
    "params": [
      [
        "startDate",
        "path",
        "date",
        true
      ],
      [
        "endDate",
        "path",
        "date",
        true
      ]
    ],
    "limitDays": 364,
    "schema": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/DateWeightDTO"
      }
    }
  },
  "weight_range": {
    "path": "/weight-service/weight/range/{startDate}/{endDate}",
    "params": [
      [
        "startDate",
        "path",
        "date",
        true
      ],
      [
        "endDate",
        "path",
        "date",
        true
      ],
      [
        "includeAll",
        "query",
        "boolean",
        false
      ]
    ],
    "limitDays": 364,
    "schema": {
      "$ref": "#/components/schemas/WeightRangeDTO"
    }
  },
  "body_battery": {
    "path": "/wellness-service/wellness/bodyBattery/reports/daily",
    "params": [
      [
        "startDate",
        "query",
        "date",
        true
      ],
      [
        "endDate",
        "query",
        "date",
        true
      ],
      [
        "chunks",
        "query",
        "int32",
        false
      ]
    ],
    "limitDays": 31,
    "schema": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/BodyBatteryDailyReportDTO"
      }
    }
  },
  "spo2": {
    "path": "/wellness-service/wellness/daily/spo2acclimation/{calendarDate}",
    "params": [
      [
        "calendarDate",
        "path",
        "date",
        true
      ]
    ],
    "limitDays": 28,
    "schema": {
      "$ref": "#/components/schemas/DailySpO2AndAcclimationDTO"
    }
  },
  "heart_rate": {
    "path": "/wellness-service/wellness/dailyHeartRate",
    "params": [
      [
        "date",
        "query",
        "date",
        true
      ]
    ],
    "limitDays": 28,
    "schema": {
      "$ref": "#/components/schemas/DailyHeartRateDTO"
    }
  },
  "wellness_activities": {
    "path": "/wellnessactivity-service/activity/summary/range/{fromDate}/{untilDate}",
    "params": [
      [
        "fromDate",
        "path",
        "date",
        true
      ],
      [
        "untilDate",
        "path",
        "date",
        true
      ]
    ],
    "limitDays": 28,
    "schema": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/WellnessActivitySummaryDTO"
      }
    }
  }
};
export const shapes = {"ActivitySummaryDTO":{"type":"object","properties":{"activityId":{"type":"integer","format":"int64"},"activityUUID":{"allOf":[{"$ref":"#/components/schemas/UUID"}]},"activityName":{"type":"string"},"description":{"type":"string"},"userProfileId":{"type":"integer","format":"int64"},"parentId":{"type":"integer","format":"int64"},"parentName":{"type":"string"},"isMultiSportParent":{"type":"boolean"},"activityTypeDTO":{"allOf":[{"$ref":"#/components/schemas/ActivityTypeDTO"}]},"eventTypeDTO":{"allOf":[{"$ref":"#/components/schemas/EventTypeDTO"}]},"accessControlRuleDTO":{"allOf":[{"$ref":"#/components/schemas/AccessControlRuleDTO"}]},"timeZoneUnitDTO":{"allOf":[{"$ref":"#/components/schemas/TimeZoneUnitDTO"}]},"metadataDTO":{"allOf":[{"$ref":"#/components/schemas/MetadataDTO"}]},"summaryDTO":{"allOf":[{"$ref":"#/components/schemas/SummaryDTO"}]},"locationName":{"type":"string"},"diveInfo":{"allOf":[{"$ref":"#/components/schemas/DiveInfoDTO"}]},"splitSummaries":{"type":"array","items":{"$ref":"#/components/schemas/SplitSummaryDTO"}},"videoGameInfo":{"allOf":[{"$ref":"#/components/schemas/VideoGameInfoDTO"}]},"deviceDisplayUnitsDTO":{"allOf":[{"$ref":"#/components/schemas/DeviceDisplayUnitsDTO"}]}}},"ActivityTypeDTO":{"type":"object","properties":{"typeId":{"type":"integer","format":"int64"},"typeKey":{"type":"string"},"parentTypeId":{"type":"integer","format":"int64"}}},"EventTypeDTO":{"type":"object","properties":{"typeId":{"type":"integer","format":"int64"},"typeKey":{"type":"string"}}},"AccessControlRuleDTO":{"type":"object","properties":{"typeId":{"type":"integer","format":"int64"},"typeKey":{"type":"string"}}},"TimeZoneUnitDTO":{"type":"object","properties":{"unitId":{"type":"integer","format":"int64"},"unitKey":{"type":"string"},"timeZone":{"type":"string"}}},"MetadataDTO":{"type":"object","properties":{"isOriginal":{"type":"boolean"},"fileFormat":{"$ref":"#/components/schemas/ApplicationFormatDTO"},"lastUpdateDate":{"type":"string"},"uploadedDate":{"type":"string"},"videoUrl":{"type":"string"},"userInfoDto":{"$ref":"#/components/schemas/UserInfoDto"},"childIds":{"type":"array","items":{"type":"integer","format":"int64"}},"childActivityTypes":{"type":"array","items":{"type":"string"}},"sensors":{"type":"array","items":{"$ref":"#/components/schemas/SensorInfoDTO"}},"activityImages":{"type":"array","items":{"$ref":"#/components/schemas/ActivityImageDTO"}},"manufacturer":{"type":"string"},"lapCount":{"type":"integer","format":"int32"},"eBikeMaxAssistModes":{"type":"integer","format":"int32"},"eBikeBatteryUsage":{"type":"integer","format":"int32"},"eBikeBatteryRemaining":{"type":"integer","format":"int32"},"eBikeAssistModeInfoDTOList":{"type":"array","items":{"$ref":"#/components/schemas/EBikeAssistModeInfoDTO"}},"hasRunPowerWindData":{"type":"boolean"},"calendarEventInfo":{"$ref":"#/components/schemas/CalendarEventInfoDTO"},"isWheelchair":{"type":"boolean"},"specializedWorkoutCategories":{"type":"array","items":{"type":"string"}},"hasMultiDayActivities":{"type":"boolean"},"personalRecord":{"type":"boolean"},"gcj02":{"type":"boolean"},"runPowerWindDataEnabled":{"type":"boolean"},"trimmed":{"type":"boolean"},"manualActivity":{"type":"boolean"},"elevationCorrected":{"type":"boolean"},"autoCalcCalories":{"type":"boolean"},"favorite":{"type":"boolean"}}},"ApplicationFormatDTO":{"type":"object","properties":{"formatId":{"type":"integer","format":"int64"},"formatKey":{"type":"string"}}},"UserInfoDto":{"type":"object","properties":{"userProfilePk":{"type":"integer","format":"int64"},"displayname":{"type":"string"},"fullname":{"type":"string"},"profileImageUrlLarge":{"type":"string"},"profileImageUrlMedium":{"type":"string"},"profileImageUrlSmall":{"type":"string"}}},"UUID":{"type":"object","properties":{"uuid":{"type":"string"}}},"SensorInfoDTO":{"type":"object","properties":{"manufacturer":{"type":"string"},"serialNumber":{"type":"integer","format":"int64"},"sku":{"type":"string"},"fitProductNumber":{"type":"integer","format":"int32"},"sourceType":{"type":"string"},"antplusDeviceType":{"type":"string"},"localDeviceType":{"type":"string"},"bodyLocation":{"type":"string"},"softwareVersion":{"type":"number","format":"float"},"batteryStatus":{"type":"string"},"bleDeviceType":{"type":"string"},"productName":{"type":"string"},"batteryLevel":{"type":"integer","format":"int32"}}},"ActivityImageDTO":{"type":"object","properties":{"url":{"type":"string"},"smallUrl":{"type":"string"},"mediumUrl":{"type":"string"},"expirationTimestamp":{"type":"integer","format":"int64"}}},"EBikeAssistModeInfoDTO":{"type":"object","properties":{"ebikeAssistMode":{"type":"integer","format":"int32"},"ebikeAssistModeName":{"type":"string"}}},"CalendarEventInfoDTO":{"type":"object","properties":{"completionTargetValue":{"type":"number","format":"float"},"completionTargetUnitType":{"type":"string"},"customGoalValue":{"type":"number","format":"float"},"customGoalUnitType":{"type":"string"}}},"SummaryDTO":{"type":"object","properties":{"startTimeLocal":{"type":"string"},"startTimeGMT":{"type":"string"},"startLatitude":{"type":"number","format":"double"},"startLongitude":{"type":"number","format":"double"},"distance":{"type":"number","format":"double"},"duration":{"type":"number","format":"double"},"movingDuration":{"type":"number","format":"double"},"elapsedDuration":{"type":"number","format":"double"},"elevationGain":{"type":"number","format":"double"},"elevationLoss":{"type":"number","format":"double"},"maxElevation":{"type":"number","format":"double"},"minElevation":{"type":"number","format":"double"},"avgElevation":{"type":"number","format":"double"},"averageSpeed":{"type":"number","format":"double"},"averageMovingSpeed":{"type":"number","format":"double"},"maxSpeed":{"type":"number","format":"double"},"calories":{"type":"number","format":"double"},"bmrCalories":{"type":"number","format":"double"},"averageHR":{"type":"number","format":"double"},"maxHR":{"type":"number","format":"double"},"minHR":{"type":"number","format":"double"},"averageRunCadence":{"type":"number","format":"double"},"maxRunCadence":{"type":"number","format":"double"},"maxLapAvgRunCadence":{"type":"number","format":"double"},"averageBikeCadence":{"type":"number","format":"double"},"maxBikeCadence":{"type":"number","format":"double"},"averageSwimCadence":{"type":"number","format":"double"},"maxSwimCadence":{"type":"number","format":"double"},"averageTemperature":{"type":"number","format":"double"},"maxTemperature":{"type":"number","format":"double"},"minTemperature":{"type":"number","format":"double"},"averagePower":{"type":"number","format":"double"},"maxPower":{"type":"number","format":"double"},"maxPowerTwentyMinutes":{"type":"number","format":"double"},"minPower":{"type":"number","format":"double"},"normalizedPower":{"type":"number","format":"double"},"functionalThresholdPower":{"type":"number","format":"double"},"totalWork":{"type":"number","format":"double"},"leftBalance":{"type":"number","format":"double"},"rightBalance":{"type":"number","format":"double"},"leftTorqueEffectiveness":{"type":"number","format":"double"},"rightTorqueEffectiveness":{"type":"number","format":"double"},"leftPedalSmoothness":{"type":"number","format":"double"},"rightPedalSmoothness":{"type":"number","format":"double"},"groundContactTime":{"type":"number","format":"double"},"groundContactBalanceLeft":{"type":"number","format":"double"},"strideLength":{"type":"number","format":"double"},"verticalOscillation":{"type":"number","format":"double"},"trainingEffect":{"type":"number","format":"double"},"anaerobicTrainingEffect":{"type":"number","format":"double"},"aerobicTrainingEffectMessage":{"type":"string"},"anaerobicTrainingEffectMessage":{"type":"string"},"trainingStressScore":{"type":"number","format":"double"},"intensityFactor":{"type":"number","format":"double"},"poolLength":{"type":"number","format":"double"},"numberOfActiveLengths":{"type":"integer","format":"int32"},"unitOfPoolLength":{"allOf":[{"$ref":"#/components/schemas/UnitDTO"}]},"totalNumberOfStrokes":{"type":"integer","format":"int32"},"averageStrokes":{"type":"number","format":"double"},"minimumStrokes":{"type":"number","format":"double"},"averageSWOLF":{"type":"number","format":"double"},"minSWOLF":{"type":"number","format":"double"},"strokeDistance":{"type":"number","format":"double"},"standingCount":{"type":"integer","format":"int32"},"seatedTime":{"type":"number","format":"double"},"standingTime":{"type":"number","format":"double"},"maxSeatedPower":{"type":"number","format":"double"},"maxStandingPower":{"type":"number","format":"double"},"averageSeatedPower":{"type":"number","format":"double"},"averageStandingPower":{"type":"number","format":"double"},"maxSeatedCadence":{"type":"number","format":"double"},"maxStandingCadence":{"type":"number","format":"double"},"averageSeatedCadence":{"type":"number","format":"double"},"averageStandingCadence":{"type":"number","format":"double"},"leftPowerPhaseStart":{"type":"number","format":"double"},"leftPowerPhaseEnd":{"type":"number","format":"double"},"leftPowerPhaseArcLength":{"type":"number","format":"double"},"leftPowerPhaseArcCenter":{"type":"number","format":"double"},"leftPowerPhasePeakStart":{"type":"number","format":"double"},"leftPowerPhasePeakEnd":{"type":"number","format":"double"},"leftPowerPhasePeakArcLength":{"type":"number","format":"double"},"leftPowerPhasePeakArcCenter":{"type":"number","format":"double"},"leftPlatformCenterOffset":{"type":"number","format":"double"},"rightPowerPhaseStart":{"type":"number","format":"double"},"rightPowerPhaseEnd":{"type":"number","format":"double"},"rightPowerPhaseArcLength":{"type":"number","format":"double"},"rightPowerPhaseArcCenter":{"type":"number","format":"double"},"rightPowerPhasePeakStart":{"type":"number","format":"double"},"rightPowerPhasePeakEnd":{"type":"number","format":"double"},"rightPowerPhasePeakArcLength":{"type":"number","format":"double"},"rightPowerPhasePeakArcCenter":{"type":"number","format":"double"},"rightPlatformCenterOffset":{"type":"number","format":"double"},"lactateThresholdHeartRate":{"type":"number","format":"double"},"averageGforce":{"type":"number","format":"double"},"maxGforce":{"type":"number","format":"double"},"verticalRatio":{"type":"number","format":"double"},"lactateThresholdSpeed":{"type":"number","format":"double"},"directFunctionalThresholdPower":{"type":"number","format":"double"},"distancePerStroke":{"type":"number","format":"double"},"strokeCadence":{"type":"number","format":"double"},"averageStrokeDistance":{"type":"number","format":"double"},"averageStrokeCadence":{"type":"number","format":"double"},"maxStrokeCadence":{"type":"number","format":"double"},"riderPosition":{"type":"integer","format":"int32"},"startTimeGMTDoubleValue":{"type":"number","format":"double"},"totalExerciseReps":{"type":"integer","format":"int32"},"totalReps":{"type":"integer","format":"int32"},"totalSets":{"type":"integer","format":"int32"},"activeSets":{"type":"integer","format":"int32"},"maxLapRepCount":{"type":"integer","format":"int32"},"maxDepth":{"type":"number","format":"double"},"averageDepth":{"type":"number","format":"double"},"surfaceInterval":{"type":"number","format":"double"},"startCns":{"type":"number","format":"double"},"endCns":{"type":"number","format":"double"},"startN2":{"type":"number","format":"double"},"endN2":{"type":"number","format":"double"},"bottomTime":{"type":"number","format":"double"},"maxBottomTime":{"type":"number","format":"double"},"diveAlert":{"type":"string"},"endLatitude":{"type":"number","format":"double"},"endLongitude":{"type":"number","format":"double"},"isDecoDive":{"type":"boolean"},"floorsClimbed":{"type":"number","format":"double"},"floorsDescended":{"type":"number","format":"double"},"avgVerticalSpeed":{"type":"number","format":"double"},"maxVerticalSpeed":{"type":"number","format":"double"},"perceivedWorkoutEffort":{"type":"integer","format":"int32"},"flow":{"type":"number","format":"double"},"grit":{"type":"number","format":"double"},"jumpCount":{"type":"integer","format":"int32"},"caloriesEstimated":{"type":"number","format":"double"},"caloriesConsumed":{"type":"number","format":"double"},"waterEstimated":{"type":"number","format":"double"},"waterConsumed":{"type":"number","format":"double"},"minRespirationRate":{"type":"number","format":"double"},"maxRespirationRate":{"type":"number","format":"double"},"avgRespirationRate":{"type":"number","format":"double"},"trainingEffectLabel":{"type":"string"},"activityTrainingLoad":{"type":"number","format":"double"},"avgFlow":{"type":"number","format":"double"},"avgGrit":{"type":"number","format":"double"},"minActivityLapDuration":{"type":"number","format":"double"},"startStress":{"type":"number","format":"double"},"endStress":{"type":"number","format":"double"},"differenceStress":{"type":"number","format":"double"},"directWorkoutFeel":{"type":"integer","format":"int32"},"directWorkoutRpe":{"type":"integer","format":"int32"},"directWorkoutComplianceScore":{"type":"integer","format":"int32"},"targetDuration":{"type":"number","format":"double"},"targetDistance":{"type":"number","format":"double"},"targetAverageSpeed":{"type":"number","format":"double"},"moderateIntensityMinutes":{"type":"integer","format":"int32"},"vigorousIntensityMinutes":{"type":"integer","format":"int32"},"steps":{"type":"integer","format":"int32"},"avgStress":{"type":"number","format":"double"},"maxStress":{"type":"number","format":"double"},"recoveryHeartRate":{"type":"integer","format":"int32"},"beginPotentialStamina":{"type":"number","format":"double"},"endPotentialStamina":{"type":"number","format":"double"},"minAvailableStamina":{"type":"number","format":"double"},"gainSolarActivityTime":{"type":"number","format":"double"},"avgSolarChargePercent":{"type":"number","format":"double"},"avgEbikeAssistLevelPercent":{"type":"number","format":"double"},"avgGradeAdjustedSpeed":{"type":"number","format":"double"},"avgWheelchairCadence":{"type":"number","format":"double"},"maxWheelchairCadence":{"type":"number","format":"double"},"avgJumpRopeCadence":{"type":"number","format":"double"},"maxJumpRopeCadence":{"type":"number","format":"double"},"avgElapsedDurationVerticalSpeed":{"type":"number","format":"double"},"surfaceTypeUnpavedPercentage":{"type":"number","format":"double"},"differenceBodyBattery":{"type":"integer","format":"int32"},"beginPackWeight":{"type":"number","format":"double"},"impactLoad":{"type":"number","format":"double"},"stepSpeedLoss":{"type":"number","format":"double"},"stepSpeedLossPercent":{"type":"number","format":"double"},"diveCount":{"type":"integer","format":"int32"},"longestPoolApneaInterval":{"type":"number","format":"double"},"avgForce":{"type":"number","format":"double"},"maxForce":{"type":"number","format":"double"},"normalizedForce":{"type":"number","format":"double"},"poolApneaBreathHoldDuration":{"type":"number","format":"double"},"avgSpo2":{"type":"integer","format":"int32"},"minSpo2":{"type":"integer","format":"int32"},"maxSpo2":{"type":"integer","format":"int32"},"carbonOffset":{"type":"number","format":"double"},"packWeightCalories":{"type":"integer","format":"int32"},"decoDive":{"type":"boolean"}}},"UnitDTO":{"type":"object","properties":{"unitKey":{"type":"string"}}},"DiveInfoDTO":{"type":"object","properties":{"weight":{"type":"number","format":"double"},"weightUnit":{"allOf":[{"$ref":"#/components/schemas/UnitDTO"}]},"exposureSuit":{"type":"string"},"suitThickness":{"type":"number","format":"double"},"visibility":{"type":"number","format":"double"},"visibilityUnit":{"allOf":[{"$ref":"#/components/schemas/UnitDTO"}]},"surfaceCondition":{"type":"string"},"current":{"type":"string"},"entryType":{"type":"string"},"equipments":{"type":"string"},"buddy":{"type":"string"},"diveSettings":{"allOf":[{"$ref":"#/components/schemas/DiveSettingsDTO"}]},"diveGases":{"type":"array","items":{"$ref":"#/components/schemas/DiveGasDTO"}},"totalSurfaceTime":{"type":"integer","format":"int64"}}},"DiveSettingsDTO":{"type":"object","properties":{"name":{"type":"string"},"model":{"type":"integer","format":"int32"},"gfLow":{"type":"integer","format":"int32"},"gfHigh":{"type":"integer","format":"int32"},"waterType":{"type":"integer","format":"int32"},"waterDensity":{"type":"number","format":"float"},"ccrLowSetpointSwitchMode":{"type":"integer","format":"int32"},"ccrLowSetpoint":{"type":"number","format":"float"},"ccrLowSetpointDepth":{"type":"number","format":"float"},"ccrHighSetpointSwitchMode":{"type":"integer","format":"int32"},"ccrHighSetpoint":{"type":"number","format":"float"},"ccrHighSetpointDepth":{"type":"number","format":"float"}}},"DiveGasDTO":{"type":"object","properties":{"heliumContent":{"type":"integer","format":"int32"},"oxygenContent":{"type":"integer","format":"int32"},"status":{"type":"integer","format":"int32"},"gasIndex":{"type":"integer","format":"int32"},"volume":{"type":"number","format":"double"},"volumeUnit":{"allOf":[{"$ref":"#/components/schemas/UnitDTO"}]},"tankType":{"type":"string"},"tankStartingPressure":{"type":"number","format":"double"},"tankStartingPressureUnit":{"allOf":[{"$ref":"#/components/schemas/UnitDTO"}]},"tankEndingPressure":{"type":"number","format":"double"},"tankEndingPressureUnit":{"allOf":[{"$ref":"#/components/schemas/UnitDTO"}]},"tankSize":{"type":"number","format":"double"},"tankSizeUnit":{"allOf":[{"$ref":"#/components/schemas/UnitDTO"}]},"sacRate":{"type":"number","format":"double"},"gasMode":{"type":"integer","format":"int32"}}},"SplitSummaryDTO":{"type":"object","properties":{"startTimeLocal":{"type":"string"},"startTimeGMT":{"type":"string"},"startLatitude":{"type":"number","format":"double"},"startLongitude":{"type":"number","format":"double"},"distance":{"type":"number","format":"double"},"duration":{"type":"number","format":"double"},"movingDuration":{"type":"number","format":"double"},"elapsedDuration":{"type":"number","format":"double"},"elevationGain":{"type":"number","format":"double"},"elevationLoss":{"type":"number","format":"double"},"maxElevation":{"type":"number","format":"double"},"minElevation":{"type":"number","format":"double"},"avgElevation":{"type":"number","format":"double"},"averageSpeed":{"type":"number","format":"double"},"averageMovingSpeed":{"type":"number","format":"double"},"maxSpeed":{"type":"number","format":"double"},"calories":{"type":"number","format":"double"},"bmrCalories":{"type":"number","format":"double"},"averageHR":{"type":"number","format":"double"},"maxHR":{"type":"number","format":"double"},"minHR":{"type":"number","format":"double"},"averageRunCadence":{"type":"number","format":"double"},"maxRunCadence":{"type":"number","format":"double"},"maxLapAvgRunCadence":{"type":"number","format":"double"},"averageBikeCadence":{"type":"number","format":"double"},"maxBikeCadence":{"type":"number","format":"double"},"averageSwimCadence":{"type":"number","format":"double"},"maxSwimCadence":{"type":"number","format":"double"},"averageTemperature":{"type":"number","format":"double"},"maxTemperature":{"type":"number","format":"double"},"minTemperature":{"type":"number","format":"double"},"averagePower":{"type":"number","format":"double"},"maxPower":{"type":"number","format":"double"},"maxPowerTwentyMinutes":{"type":"number","format":"double"},"minPower":{"type":"number","format":"double"},"normalizedPower":{"type":"number","format":"double"},"functionalThresholdPower":{"type":"number","format":"double"},"totalWork":{"type":"number","format":"double"},"leftBalance":{"type":"number","format":"double"},"rightBalance":{"type":"number","format":"double"},"leftTorqueEffectiveness":{"type":"number","format":"double"},"rightTorqueEffectiveness":{"type":"number","format":"double"},"leftPedalSmoothness":{"type":"number","format":"double"},"rightPedalSmoothness":{"type":"number","format":"double"},"groundContactTime":{"type":"number","format":"double"},"groundContactBalanceLeft":{"type":"number","format":"double"},"strideLength":{"type":"number","format":"double"},"verticalOscillation":{"type":"number","format":"double"},"trainingEffect":{"type":"number","format":"double"},"anaerobicTrainingEffect":{"type":"number","format":"double"},"aerobicTrainingEffectMessage":{"type":"string"},"anaerobicTrainingEffectMessage":{"type":"string"},"trainingStressScore":{"type":"number","format":"double"},"intensityFactor":{"type":"number","format":"double"},"poolLength":{"type":"number","format":"double"},"numberOfActiveLengths":{"type":"integer","format":"int32"},"unitOfPoolLength":{"allOf":[{"$ref":"#/components/schemas/UnitDTO"}]},"totalNumberOfStrokes":{"type":"integer","format":"int32"},"averageStrokes":{"type":"number","format":"double"},"minimumStrokes":{"type":"number","format":"double"},"averageSWOLF":{"type":"number","format":"double"},"minSWOLF":{"type":"number","format":"double"},"strokeDistance":{"type":"number","format":"double"},"standingCount":{"type":"integer","format":"int32"},"seatedTime":{"type":"number","format":"double"},"standingTime":{"type":"number","format":"double"},"maxSeatedPower":{"type":"number","format":"double"},"maxStandingPower":{"type":"number","format":"double"},"averageSeatedPower":{"type":"number","format":"double"},"averageStandingPower":{"type":"number","format":"double"},"maxSeatedCadence":{"type":"number","format":"double"},"maxStandingCadence":{"type":"number","format":"double"},"averageSeatedCadence":{"type":"number","format":"double"},"averageStandingCadence":{"type":"number","format":"double"},"leftPowerPhaseStart":{"type":"number","format":"double"},"leftPowerPhaseEnd":{"type":"number","format":"double"},"leftPowerPhaseArcLength":{"type":"number","format":"double"},"leftPowerPhaseArcCenter":{"type":"number","format":"double"},"leftPowerPhasePeakStart":{"type":"number","format":"double"},"leftPowerPhasePeakEnd":{"type":"number","format":"double"},"leftPowerPhasePeakArcLength":{"type":"number","format":"double"},"leftPowerPhasePeakArcCenter":{"type":"number","format":"double"},"leftPlatformCenterOffset":{"type":"number","format":"double"},"rightPowerPhaseStart":{"type":"number","format":"double"},"rightPowerPhaseEnd":{"type":"number","format":"double"},"rightPowerPhaseArcLength":{"type":"number","format":"double"},"rightPowerPhaseArcCenter":{"type":"number","format":"double"},"rightPowerPhasePeakStart":{"type":"number","format":"double"},"rightPowerPhasePeakEnd":{"type":"number","format":"double"},"rightPowerPhasePeakArcLength":{"type":"number","format":"double"},"rightPowerPhasePeakArcCenter":{"type":"number","format":"double"},"rightPlatformCenterOffset":{"type":"number","format":"double"},"lactateThresholdHeartRate":{"type":"number","format":"double"},"averageGforce":{"type":"number","format":"double"},"maxGforce":{"type":"number","format":"double"},"verticalRatio":{"type":"number","format":"double"},"lactateThresholdSpeed":{"type":"number","format":"double"},"directFunctionalThresholdPower":{"type":"number","format":"double"},"distancePerStroke":{"type":"number","format":"double"},"strokeCadence":{"type":"number","format":"double"},"averageStrokeDistance":{"type":"number","format":"double"},"averageStrokeCadence":{"type":"number","format":"double"},"maxStrokeCadence":{"type":"number","format":"double"},"riderPosition":{"type":"integer","format":"int32"},"startTimeGMTDoubleValue":{"type":"number","format":"double"},"totalExerciseReps":{"type":"integer","format":"int32"},"totalReps":{"type":"integer","format":"int32"},"totalSets":{"type":"integer","format":"int32"},"activeSets":{"type":"integer","format":"int32"},"maxLapRepCount":{"type":"integer","format":"int32"},"maxDepth":{"type":"number","format":"double"},"averageDepth":{"type":"number","format":"double"},"surfaceInterval":{"type":"number","format":"double"},"startCns":{"type":"number","format":"double"},"endCns":{"type":"number","format":"double"},"startN2":{"type":"number","format":"double"},"endN2":{"type":"number","format":"double"},"bottomTime":{"type":"number","format":"double"},"maxBottomTime":{"type":"number","format":"double"},"diveAlert":{"type":"string"},"endLatitude":{"type":"number","format":"double"},"endLongitude":{"type":"number","format":"double"},"isDecoDive":{"type":"boolean"},"floorsClimbed":{"type":"number","format":"double"},"floorsDescended":{"type":"number","format":"double"},"avgVerticalSpeed":{"type":"number","format":"double"},"maxVerticalSpeed":{"type":"number","format":"double"},"perceivedWorkoutEffort":{"type":"integer","format":"int32"},"flow":{"type":"number","format":"double"},"grit":{"type":"number","format":"double"},"jumpCount":{"type":"integer","format":"int32"},"caloriesEstimated":{"type":"number","format":"double"},"caloriesConsumed":{"type":"number","format":"double"},"waterEstimated":{"type":"number","format":"double"},"waterConsumed":{"type":"number","format":"double"},"minRespirationRate":{"type":"number","format":"double"},"maxRespirationRate":{"type":"number","format":"double"},"avgRespirationRate":{"type":"number","format":"double"},"trainingEffectLabel":{"type":"string"},"activityTrainingLoad":{"type":"number","format":"double"},"avgFlow":{"type":"number","format":"double"},"avgGrit":{"type":"number","format":"double"},"minActivityLapDuration":{"type":"number","format":"double"},"startStress":{"type":"number","format":"double"},"endStress":{"type":"number","format":"double"},"differenceStress":{"type":"number","format":"double"},"directWorkoutFeel":{"type":"integer","format":"int32"},"directWorkoutRpe":{"type":"integer","format":"int32"},"directWorkoutComplianceScore":{"type":"integer","format":"int32"},"targetDuration":{"type":"number","format":"double"},"targetDistance":{"type":"number","format":"double"},"targetAverageSpeed":{"type":"number","format":"double"},"moderateIntensityMinutes":{"type":"integer","format":"int32"},"vigorousIntensityMinutes":{"type":"integer","format":"int32"},"steps":{"type":"integer","format":"int32"},"avgStress":{"type":"number","format":"double"},"maxStress":{"type":"number","format":"double"},"recoveryHeartRate":{"type":"integer","format":"int32"},"beginPotentialStamina":{"type":"number","format":"double"},"endPotentialStamina":{"type":"number","format":"double"},"minAvailableStamina":{"type":"number","format":"double"},"gainSolarActivityTime":{"type":"number","format":"double"},"avgSolarChargePercent":{"type":"number","format":"double"},"avgEbikeAssistLevelPercent":{"type":"number","format":"double"},"avgGradeAdjustedSpeed":{"type":"number","format":"double"},"avgWheelchairCadence":{"type":"number","format":"double"},"maxWheelchairCadence":{"type":"number","format":"double"},"avgJumpRopeCadence":{"type":"number","format":"double"},"maxJumpRopeCadence":{"type":"number","format":"double"},"avgElapsedDurationVerticalSpeed":{"type":"number","format":"double"},"surfaceTypeUnpavedPercentage":{"type":"number","format":"double"},"differenceBodyBattery":{"type":"integer","format":"int32"},"beginPackWeight":{"type":"number","format":"double"},"impactLoad":{"type":"number","format":"double"},"stepSpeedLoss":{"type":"number","format":"double"},"stepSpeedLossPercent":{"type":"number","format":"double"},"diveCount":{"type":"integer","format":"int32"},"longestPoolApneaInterval":{"type":"number","format":"double"},"avgForce":{"type":"number","format":"double"},"maxForce":{"type":"number","format":"double"},"normalizedForce":{"type":"number","format":"double"},"poolApneaBreathHoldDuration":{"type":"number","format":"double"},"avgSpo2":{"type":"integer","format":"int32"},"minSpo2":{"type":"integer","format":"int32"},"maxSpo2":{"type":"integer","format":"int32"},"carbonOffset":{"type":"number","format":"double"},"packWeightCalories":{"type":"integer","format":"int32"},"messageIndex":{"type":"integer","format":"int32"},"splitType":{"type":"string"},"noOfSplits":{"type":"integer","format":"int32"},"averagePowerTarget":{"type":"number","format":"double"},"numFalls":{"type":"integer","format":"int32"},"numClimbSends":{"type":"integer","format":"int32"},"numClimbsAttempted":{"type":"integer","format":"int32"},"numClimbsCompleted":{"type":"integer","format":"int32"},"maxElevationGain":{"type":"number","format":"double"},"averageElevationGain":{"type":"number","format":"double"},"maxDistance":{"type":"integer","format":"int32"},"maxDistanceWithPrecision":{"type":"number","format":"double"},"maxGradeValue":{"allOf":[{"$ref":"#/components/schemas/GradeValueDTO"}]},"mode":{"type":"string"},"gamesWon":{"type":"integer","format":"int32"},"swimStraightnessScore":{"type":"integer","format":"int32"},"swimStraightnessExtraDistance":{"type":"number","format":"double"},"weightedMeanBestFiveMaxSpeedOverTenSeconds":{"type":"number","format":"double"},"maxPisteDifficulty":{"type":"string"},"avgReactionTime":{"type":"number","format":"double"},"minReactionTime":{"type":"number","format":"double"},"avgStepFrequency":{"type":"number","format":"double"},"maxStepFrequency":{"type":"number","format":"double"},"gctAirTimeRatio":{"type":"number","format":"double"},"maxAcceleration":{"type":"number","format":"double"},"avgMaxAcceleration":{"type":"number","format":"double"},"avgMaxSpeed":{"type":"number","format":"double"},"minStanceTime":{"type":"number","format":"double"},"avgStanceTime":{"type":"number","format":"double"},"avgStanceTimePercent":{"type":"number","format":"double"},"avgStepLength":{"type":"number","format":"double"},"maxStepLength":{"type":"number","format":"double"},"avgDistanceToMaxSpeed":{"type":"number","format":"double"},"avgPackWeight":{"type":"integer","format":"int32"},"maxPackWeight":{"type":"integer","format":"int32"},"maxDuration":{"type":"number","format":"double"},"decoDive":{"type":"boolean"}}},"GradeValueDTO":{"type":"object","properties":{"valueKey":{"type":"string"},"scale":{"type":"string"}}},"VideoGameInfoDTO":{"type":"object","properties":{"name":{"type":"string"},"type":{"type":"string"}}},"DeviceDisplayUnitsDTO":{"type":"object","properties":{"distanceDisplayMeasure":{"type":"string"},"elevationDisplayMeasure":{"type":"string"},"speedDisplayMeasure":{"type":"string"},"verticalSpeedDisplayMeasure":{"type":"string"}}},"ActivityWorkoutDTO":{"type":"object","properties":{"index":{"type":"integer","format":"int32"},"workoutName":{"type":"string"},"timeCreated":{"type":"string"},"sport":{"type":"string"},"manufacturer":{"type":"string"},"multisportSet":{"type":"integer","format":"int32"},"steps":{"type":"array","items":{"$ref":"#/components/schemas/WorkoutStepDTO"}},"workoutPhrase":{"type":"string"}}},"WorkoutStepDTO":{"type":"object","properties":{"stepIndex":{"type":"integer","format":"int32"},"name":{"type":"string"},"intensity":{"type":"string"},"durationType":{"type":"string"},"durationValue":{"type":"number","format":"double"},"targetType":{"type":"string"},"targetValue":{"type":"number","format":"double"},"targetValueLow":{"type":"number","format":"double"},"targetValueHigh":{"type":"number","format":"double"},"notes":{"type":"string"},"equipmentType":{"type":"string"},"exerciseCategory":{"type":"string"},"exerciseName":{"type":"string"},"exerciseWeightValue":{"type":"number","format":"double"},"weightDisplayUnit":{"type":"string"}}},"SimpleActivityTypeDTO":{"type":"object","properties":{"key":{"type":"string"},"parent":{"type":"string"}}},"SummarizedActivityDTO":{"type":"object","properties":{"activityId":{"type":"integer","format":"int64"},"activityName":{"type":"string"},"description":{"type":"string"},"startTimeLocal":{"type":"string"},"startTimeGMT":{"type":"string"},"activityType":{"allOf":[{"$ref":"#/components/schemas/ActivityTypeDTO"}]},"eventType":{"allOf":[{"$ref":"#/components/schemas/EventTypeDTO"}]},"comments":{"type":"array","items":{"$ref":"#/components/schemas/ActivityCommentDTO"}},"isFavorite":{"type":"boolean"},"isPR":{"type":"boolean"},"isAutoCalcCalories":{"type":"boolean"},"isParent":{"type":"boolean"},"parentId":{"type":"integer","format":"int64"},"distance":{"type":"number","format":"double"},"duration":{"type":"number","format":"double"},"elapsedDuration":{"type":"number","format":"double"},"movingDuration":{"type":"number","format":"double"},"elevationGain":{"type":"number","format":"double"},"elevationLoss":{"type":"number","format":"double"},"averageSpeed":{"type":"number","format":"double"},"maxSpeed":{"type":"number","format":"double"},"startLatitude":{"type":"number","format":"double"},"startLongitude":{"type":"number","format":"double"},"hasPolyline":{"type":"boolean"},"hasImages":{"type":"boolean"},"ownerId":{"type":"integer","format":"int64"},"ownerDisplayName":{"type":"string"},"ownerFullName":{"type":"string"},"ownerProfileImageUrlSmall":{"type":"string"},"ownerProfileImageUrlMedium":{"type":"string"},"ownerProfileImageUrlLarge":{"type":"string"},"calories":{"type":"number","format":"double"},"bmrCalories":{"type":"number","format":"double"},"averageHR":{"type":"number","format":"double"},"maxHR":{"type":"number","format":"double"},"averageRunningCadenceInStepsPerMinute":{"type":"number","format":"double"},"maxRunningCadenceInStepsPerMinute":{"type":"number","format":"double"},"maxLapAvgRunCadence":{"type":"number","format":"double"},"averageBikingCadenceInRevPerMinute":{"type":"number","format":"double"},"maxBikingCadenceInRevPerMinute":{"type":"number","format":"double"},"averageSwimCadenceInStrokesPerMinute":{"type":"number","format":"double"},"maxSwimCadenceInStrokesPerMinute":{"type":"number","format":"double"},"averageSwolf":{"type":"number","format":"double"},"activeLengths":{"type":"integer","format":"int64"},"steps":{"type":"integer","format":"int64"},"numberOfActivityLikes":{"type":"integer","format":"int32"},"numberOfActivityComments":{"type":"integer","format":"int32"},"likedByUser":{"type":"boolean"},"commentedByUser":{"type":"boolean"},"activityLikeDisplayNames":{"type":"array","items":{"type":"string"}},"activityLikeFullNames":{"type":"array","items":{"type":"string"}},"activityLikeProfileImageUrls":{"type":"array","items":{"type":"string"}},"requestorRelationship":{"type":"string"},"privacy":{"allOf":[{"$ref":"#/components/schemas/AccessControlRuleDTO"}]},"poolLength":{"type":"number","format":"double"},"unitOfPoolLength":{"allOf":[{"$ref":"#/components/schemas/UnitDTO"}]},"hasVideo":{"type":"boolean"},"videoUrl":{"type":"string"},"beginTimestamp":{"type":"integer","format":"int64"},"sportTypeId":{"type":"integer","format":"int32"},"avgPower":{"type":"number","format":"double"},"maxPower":{"type":"number","format":"double"},"aerobicTrainingEffect":{"type":"number","format":"double"},"anaerobicTrainingEffect":{"type":"number","format":"double"},"strokes":{"type":"number","format":"double"},"normPower":{"type":"number","format":"double"},"leftBalance":{"type":"number","format":"double"},"rightBalance":{"type":"number","format":"double"},"avgLeftBalance":{"type":"number","format":"double"},"max20MinPower":{"type":"number","format":"double"},"avgVerticalOscillation":{"type":"number","format":"double"},"avgGroundContactTime":{"type":"number","format":"double"},"avgStrideLength":{"type":"number","format":"double"},"avgFractionalCadence":{"type":"number","format":"double"},"maxFractionalCadence":{"type":"number","format":"double"},"trainingStressScore":{"type":"number","format":"double"},"intensityFactor":{"type":"number","format":"double"},"vO2MaxValue":{"type":"number","format":"double"},"avgVerticalRatio":{"type":"number","format":"double"},"avgGroundContactBalance":{"type":"number","format":"double"},"lactateThresholdBpm":{"type":"number","format":"double"},"getlactateThresholdSpeed":{"type":"number","format":"double"},"maxFtp":{"type":"number","format":"double"},"avgStrokeDistance":{"type":"number","format":"double"},"avgStrokeCadence":{"type":"number","format":"double"},"maxStrokeCadence":{"type":"number","format":"double"},"avgStrokes":{"type":"number","format":"double"},"minStrokes":{"type":"number","format":"double"},"minTemperature":{"type":"number","format":"double"},"maxTemperature":{"type":"number","format":"double"},"minElevation":{"type":"number","format":"double"},"maxElevation":{"type":"number","format":"double"},"avgElevation":{"type":"number","format":"double"},"avgDoubleCadence":{"type":"number","format":"double"},"maxDoubleCadence":{"type":"number","format":"double"},"isElevationCorrected":{"type":"boolean"},"summarizedExerciseSets":{"type":"array","items":{"$ref":"#/components/schemas/SummarizedExerciseSet"}},"maxDepth":{"type":"number","format":"double"},"avgDepth":{"type":"number","format":"double"},"surfaceInterval":{"type":"number","format":"double"},"startN2":{"type":"number","format":"double"},"endN2":{"type":"number","format":"double"},"startCns":{"type":"number","format":"double"},"endCns":{"type":"number","format":"double"},"isDecoDive":{"type":"boolean"},"summarizedDiveInfo":{"allOf":[{"$ref":"#/components/schemas/SummarizedDiveInfoDTO"}]},"diveCount":{"type":"integer","format":"int32"},"activityLikeAuthors":{"type":"array","items":{"$ref":"#/components/schemas/UserInfoDto"}},"avgVerticalSpeed":{"type":"number","format":"double"},"maxVerticalSpeed":{"type":"number","format":"double"},"floorsClimbed":{"type":"number","format":"double"},"floorsDescended":{"type":"number","format":"double"},"manufacturer":{"type":"string"},"diveNumber":{"type":"integer","format":"int64"},"locationName":{"type":"string"},"bottomTime":{"type":"number","format":"double"},"lapCount":{"type":"integer","format":"int32"},"endLatitude":{"type":"number","format":"double"},"endLongitude":{"type":"number","format":"double"},"flow":{"type":"number","format":"double"},"grit":{"type":"number","format":"double"},"jumpCount":{"type":"integer","format":"int32"},"caloriesEstimated":{"type":"number","format":"double"},"caloriesConsumed":{"type":"number","format":"double"},"waterEstimated":{"type":"number","format":"double"},"waterConsumed":{"type":"number","format":"double"},"maxAvgPower_1":{"type":"integer","format":"int32"},"maxAvgPower_2":{"type":"integer","format":"int32"},"maxAvgPower_5":{"type":"integer","format":"int32"},"maxAvgPower_10":{"type":"integer","format":"int32"},"maxAvgPower_20":{"type":"integer","format":"int32"},"maxAvgPower_30":{"type":"integer","format":"int32"},"maxAvgPower_60":{"type":"integer","format":"int32"},"maxAvgPower_120":{"type":"integer","format":"int32"},"maxAvgPower_300":{"type":"integer","format":"int32"},"maxAvgPower_600":{"type":"integer","format":"int32"},"maxAvgPower_1200":{"type":"integer","format":"int32"},"maxAvgPower_1800":{"type":"integer","format":"int32"},"maxAvgPower_3600":{"type":"integer","format":"int32"},"maxAvgPower_7200":{"type":"integer","format":"int32"},"maxAvgPower_18000":{"type":"integer","format":"int32"},"excludeFromPowerCurveReports":{"type":"boolean"},"totalSets":{"type":"integer","format":"int32"},"activeSets":{"type":"integer","format":"int32"},"totalReps":{"type":"integer","format":"int32"},"minRespirationRate":{"type":"number","format":"double"},"maxRespirationRate":{"type":"number","format":"double"},"avgRespirationRate":{"type":"number","format":"double"},"trainingEffectLabel":{"type":"string"},"activityTrainingLoad":{"type":"number","format":"double"},"avgFlow":{"type":"number","format":"double"},"avgGrit":{"type":"number","format":"double"},"minActivityLapDuration":{"type":"number","format":"double"},"avgStress":{"type":"number","format":"double"},"startStress":{"type":"number","format":"double"},"endStress":{"type":"number","format":"double"},"differenceStress":{"type":"number","format":"double"},"maxStress":{"type":"number","format":"double"},"aerobicTrainingEffectMessage":{"type":"string"},"anaerobicTrainingEffectMessage":{"type":"string"},"splitSummaries":{"type":"array","items":{"$ref":"#/components/schemas/MinimalSplitSummaryDTO"}},"isManualActivity":{"type":"boolean"},"moderateIntensityMinutes":{"type":"integer","format":"int32"},"vigorousIntensityMinutes":{"type":"integer","format":"int32"},"maxBottomTime":{"type":"number","format":"double"},"hasSeedFirstbeatProfile":{"type":"boolean"},"avgGradeAdjustedSpeed":{"type":"number","format":"double"},"avgWheelchairCadence":{"type":"number","format":"double"},"maxWheelchairCadence":{"type":"number","format":"double"},"avgJumpRopeCadence":{"type":"number","format":"double"},"maxJumpRopeCadence":{"type":"number","format":"double"},"gameName":{"type":"string"},"differenceBodyBattery":{"type":"integer","format":"int32"},"gameType":{"type":"string"},"beginPackWeight":{"type":"number","format":"double"},"fastestSplit_1000":{"type":"number","format":"double"},"fastestSplit_1609":{"type":"number","format":"double"},"fastestSplit_5000":{"type":"number","format":"double"},"fastestSplit_10000":{"type":"number","format":"double"},"fastestSplit_21098":{"type":"number","format":"double"},"fastestSplit_42195":{"type":"number","format":"double"},"fastestSplit_40000":{"type":"number","format":"double"},"fastestSplit_100":{"type":"number","format":"double"},"fastestSplit_400":{"type":"number","format":"double"},"fastestSplit_750":{"type":"number","format":"double"},"fastestSplit_1500":{"type":"number","format":"double"},"fastestSplit_91":{"type":"number","format":"double"},"fastestSplit_457":{"type":"number","format":"double"},"fastestSplit_914":{"type":"number","format":"double"},"fastestSplit_1508":{"type":"number","format":"double"},"impactLoad":{"type":"number","format":"double"},"avgStepSpeedLoss":{"type":"number","format":"double"},"avgStepSpeedLossPercent":{"type":"number","format":"double"},"hrTimeInZone_1":{"type":"number","format":"double"},"hrTimeInZone_2":{"type":"number","format":"double"},"hrTimeInZone_3":{"type":"number","format":"double"},"hrTimeInZone_4":{"type":"number","format":"double"},"hrTimeInZone_5":{"type":"number","format":"double"},"powerTimeInZone_1":{"type":"number","format":"double"},"powerTimeInZone_2":{"type":"number","format":"double"},"powerTimeInZone_3":{"type":"number","format":"double"},"powerTimeInZone_4":{"type":"number","format":"double"},"powerTimeInZone_5":{"type":"number","format":"double"},"powerTimeInZone_6":{"type":"number","format":"double"},"powerTimeInZone_7":{"type":"number","format":"double"},"longestPoolApneaInterval":{"type":"number","format":"double"},"avgForce":{"type":"number","format":"double"},"maxForce":{"type":"number","format":"double"},"normalizedForce":{"type":"number","format":"double"},"poolApneaBreathHoldDuration":{"type":"number","format":"double"},"deviceDisplayUnitsDTO":{"allOf":[{"$ref":"#/components/schemas/DeviceDisplayUnitsDTO"}]},"endTimeGMT":{"type":"string"},"qualifyingDive":{"type":"boolean"},"multiDayActivityUUIDs":{"type":"array","items":{"type":"string","format":"uuid"}},"activityUUID":{"type":"string","format":"uuid"},"carbonOffset":{"type":"number","format":"double"},"packWeightCalories":{"type":"integer","format":"int32"},"standingTime":{"type":"number","format":"double"},"seatedTime":{"type":"number","format":"double"},"maxStandingPower":{"type":"number","format":"double"},"maxSeatedPower":{"type":"number","format":"double"},"avgStandingPower":{"type":"number","format":"double"},"avgSeatedPower":{"type":"number","format":"double"},"parent":{"type":"boolean"},"decoDive":{"type":"boolean"},"elevationCorrected":{"type":"boolean"},"pr":{"type":"boolean"},"manualActivity":{"type":"boolean"},"favorite":{"type":"boolean"},"autoCalcCalories":{"type":"boolean"}}},"ActivityCommentDTO":{"type":"object","properties":{"conversationCommentUuid":{"type":"string"},"conversationCommentPk":{"type":"integer","format":"int64"},"conversationUuid":{"type":"string"},"activityCommentPk":{"type":"integer","format":"int64"},"authorSocProfilePk":{"type":"integer","format":"int64"},"authorDisplayName":{"type":"string"},"authorFullName":{"type":"string"},"authorUserProfilePk":{"type":"integer","format":"int64"},"authorImageUrl":{"type":"string"},"body":{"type":"string"},"activityId":{"type":"integer","format":"int64"},"activityCommentLikeCount":{"type":"integer","format":"int32"},"requestorCanEdit":{"type":"boolean"},"requestorCanDelete":{"type":"boolean"},"authorPro":{"type":"boolean"},"createDate":{"type":"string","format":"date-time"},"lastUpdatedDate":{"type":"string","format":"date-time"},"activityCommentLikedByUser":{"type":"boolean"},"activityCommentLikeDisplayNames":{"type":"array","items":{"type":"string"}},"activityCommentLikeFullNames":{"type":"array","items":{"type":"string"}},"groupPk":{"type":"integer","format":"int64"},"activityCommentLikeAuthors":{"type":"array","items":{"$ref":"#/components/schemas/UserInfoDto"}}}},"SummarizedExerciseSet":{"type":"object","properties":{"category":{"type":"string"},"subCategory":{"type":"string"},"reps":{"type":"integer","format":"int32"},"volume":{"type":"integer","format":"int32"},"duration":{"type":"number","format":"double"},"sets":{"type":"integer","format":"int32"},"maxWeight":{"type":"integer","format":"int32"},"peakPower":{"type":"number","format":"double"},"concentricMeanVelocity":{"type":"number","format":"double"}}},"SummarizedDiveInfoDTO":{"type":"object","properties":{"weight":{"type":"number","format":"double"},"weightUnit":{"allOf":[{"$ref":"#/components/schemas/UnitDTO"}]},"visibility":{"type":"number","format":"double"},"visibilityUnit":{"allOf":[{"$ref":"#/components/schemas/UnitDTO"}]},"surfaceCondition":{"type":"string"},"current":{"type":"string"},"waterType":{"type":"integer","format":"int32"},"waterDensity":{"type":"number","format":"float"},"summarizedDiveGases":{"type":"array","items":{"$ref":"#/components/schemas/SummarizedDiveGasDTO"}},"totalSurfaceTime":{"type":"integer","format":"int64"}}},"SummarizedDiveGasDTO":{"type":"object","properties":{"heliumContent":{"type":"integer","format":"int32"},"oxygenContent":{"type":"integer","format":"int32"},"gasIndex":{"type":"integer","format":"int32"},"gasMode":{"type":"integer","format":"int32"}}},"MinimalSplitSummaryDTO":{"type":"object","properties":{"noOfSplits":{"type":"integer","format":"int32"},"maxGradeValue":{"allOf":[{"$ref":"#/components/schemas/GradeValueDTO"}]},"totalAscent":{"type":"number","format":"double"},"duration":{"type":"number","format":"double"},"splitType":{"type":"string"},"numClimbSends":{"type":"integer","format":"int32"},"maxElevationGain":{"type":"number","format":"double"},"averageElevationGain":{"type":"number","format":"double"},"maxDistance":{"type":"integer","format":"int32"},"maxDistanceWithPrecision":{"type":"number","format":"double"},"distance":{"type":"number","format":"double"},"averageSpeed":{"type":"number","format":"double"},"maxSpeed":{"type":"number","format":"double"},"mode":{"type":"string"},"numFalls":{"type":"integer","format":"int32"},"avgStress":{"type":"number","format":"double"},"avgStressWin":{"type":"number","format":"double"},"avgStressLoss":{"type":"number","format":"double"},"avgStressDraw":{"type":"number","format":"double"},"gamesWon":{"type":"integer","format":"int32"},"gamesNotWon":{"type":"integer","format":"int32"},"gamesAverageWon":{"type":"number","format":"double"},"elevationLoss":{"type":"number","format":"double"},"maxPackWeight":{"type":"integer","format":"int32"},"avgPackWeight":{"type":"integer","format":"int32"},"maxDuration":{"type":"number","format":"double"},"avgReactionTime":{"type":"number","format":"double"},"minReactionTime":{"type":"number","format":"double"},"avgDistanceToMaxSpeed":{"type":"number","format":"double"},"avgStepFrequency":{"type":"number","format":"double"},"maxStepFrequency":{"type":"number","format":"double"},"avgStepLength":{"type":"number","format":"double"},"verticalRatio":{"type":"number","format":"double"},"verticalOscillation":{"type":"number","format":"double"},"avgGroundContactBalanceLeft":{"type":"number","format":"double"},"avgGroundContactTime":{"type":"number","format":"double"},"avgStanceTimePercent":{"type":"number","format":"double"}}},"HeartRateZonesDTO":{"type":"object","properties":{"trainingMethod":{"type":"string"},"restingHeartRateUsed":{"type":"integer","format":"int32"},"lactateThresholdHeartRateUsed":{"type":"integer","format":"int32"},"zone1Floor":{"type":"integer","format":"int32"},"zone2Floor":{"type":"integer","format":"int32"},"zone3Floor":{"type":"integer","format":"int32"},"zone4Floor":{"type":"integer","format":"int32"},"zone5Floor":{"type":"integer","format":"int32"},"maxHeartRateUsed":{"type":"integer","format":"int32"},"restingHrAutoUpdateUsed":{"type":"boolean"},"sport":{"type":"string"}}},"FitnessAgeDTO":{"type":"object","properties":{"chronologicalAge":{"type":"integer","format":"int32"},"fitnessAge":{"type":"number","format":"double"},"achievableFitnessAge":{"type":"number","format":"double"},"previousFitnessAge":{"type":"number","format":"double"},"components":{"type":"object","additionalProperties":{"$ref":"#/components/schemas/FitnessAgeComponent"}},"lastUpdated":{"type":"string"},"invalidReason":{"type":"string"}}},"FitnessAgeComponent":{"type":"object","properties":{"value":{"type":"number"},"targetValue":{"type":"number"},"improvementValue":{"type":"number"},"potentialAge":{"type":"number"},"priority":{"type":"number"},"stale":{"type":"boolean"},"staleInputs":{"type":"array","items":{"type":"string"}},"lastMeasurementDate":{"type":"string"},"numOfWeeksForIm":{"type":"integer","format":"int32"}}},"UserGoalsRangeDTO":{"type":"object","properties":{"userGoals":{"type":"array","items":{"$ref":"#/components/schemas/UserGoalDTO"}},"userGoalRanges":{"type":"array","items":{"$ref":"#/components/schemas/UserGoalHighLowRangeDTO"}}}},"UserGoalDTO":{"type":"object","properties":{"userGoalCategory":{"type":"string"},"userGoalType":{"type":"string"},"startDate":{"allOf":[{"$ref":"#/components/schemas/ConnectDate"}]},"endDate":{"allOf":[{"$ref":"#/components/schemas/ConnectDate"}]},"goalName":{"type":"string"},"goalValue":{"type":"number","format":"double"},"updateDate":{"allOf":[{"$ref":"#/components/schemas/ConnectDate"}]},"createDate":{"allOf":[{"$ref":"#/components/schemas/ConnectTimestamp"}]},"trackingPeriodType":{"type":"string"}}},"ConnectDate":{"type":"object","properties":{"date":{"type":"string","format":"date-time"},"localDate":{"type":"string","format":"date"}}},"ConnectTimestamp":{"type":"object","properties":{"date":{"type":"string","format":"date-time"},"localDate":{"type":"string","format":"date"}}},"UserGoalHighLowRangeDTO":{"type":"object","properties":{"userGoalCategory":{"type":"string"},"userGoalType":{"type":"string"},"startDate":{"allOf":[{"$ref":"#/components/schemas/ConnectDate"}]},"endDate":{"allOf":[{"$ref":"#/components/schemas/ConnectDate"}]},"lowWeightGoalInGrams":{"type":"number","format":"double"},"highWeightGoalInGrams":{"type":"number","format":"double"},"weekNum":{"type":"integer","format":"int32"},"trackingPeriodType":{"type":"string"}}},"HrvChartDTO":{"type":"object","properties":{"userProfilePk":{"type":"integer","format":"int64"},"hrvSummary":{"$ref":"#/components/schemas/HrvSummaryDTO"},"hrvReadings":{"type":"array","items":{"$ref":"#/components/schemas/HrvReadingDTO"}},"startTimestampGMT":{"type":"string"},"endTimestampGMT":{"type":"string"},"startTimestampLocal":{"type":"string"},"endTimestampLocal":{"type":"string"},"sleepStartTimestampGMT":{"type":"string"},"sleepEndTimestampGMT":{"type":"string"},"sleepStartTimestampLocal":{"type":"string"},"sleepEndTimestampLocal":{"type":"string"}}},"HrvSummaryDTO":{"type":"object","properties":{"calendarDate":{"type":"string"},"weeklyAvg":{"type":"integer","format":"int32"},"lastNightAvg":{"type":"integer","format":"int32"},"lastNight5MinHigh":{"type":"integer","format":"int32"},"baseline":{"$ref":"#/components/schemas/BaselineScoreDTO"},"status":{"type":"string"},"feedbackPhrase":{"type":"string"},"createTimeStamp":{"type":"string"}}},"BaselineScoreDTO":{"type":"object","properties":{"lowUpper":{"type":"integer","format":"int32"},"balancedLow":{"type":"integer","format":"int32"},"balancedUpper":{"type":"integer","format":"int32"},"markerValue":{"type":"number","format":"float"}}},"HrvReadingDTO":{"type":"object","properties":{"hrvValue":{"type":"integer","format":"int32"},"readingTimeGMT":{"type":"string"},"readingTimeLocal":{"type":"string"}}},"HrvDailySummaryDTO":{"type":"object","properties":{"hrvSummaries":{"type":"array","items":{"$ref":"#/components/schemas/HrvSummaryDTO"}},"userProfilePk":{"type":"integer","format":"int64"}}},"MaxMetDTO":{"type":"object","properties":{"generic":{"$ref":"#/components/schemas/VO2MaxDTO"},"cycling":{"$ref":"#/components/schemas/VO2MaxDTO"},"rowing":{"$ref":"#/components/schemas/VO2MaxDTO"}}},"VO2MaxDTO":{"type":"object","properties":{"calendarDate":{"type":"string"},"vo2MaxPreciseValue":{"type":"number","format":"double"},"vo2MaxValue":{"type":"number","format":"double"}}},"DailyNutritionSummaryDTO":{"properties":{"dailyNutritionContent":{"$ref":"#/components/schemas/ThinNutritionContentDTO"},"dailyNutritionGoals":{"$ref":"#/components/schemas/NutritionGoalsDTO"},"dayEndTime":{"$ref":"#/components/schemas/LocalTime"},"dayStartTime":{"$ref":"#/components/schemas/LocalTime"},"loggedFoodsWithServingSizes":{"items":{"$ref":"#/components/schemas/FoodDTO"},"type":"array"},"mealDate":{"type":"string"},"mealDetails":{"items":{"$ref":"#/components/schemas/MealDetailsDTO"},"type":"array"}},"type":"object"},"ThinNutritionContentDTO":{"properties":{"calories":{"format":"int32","type":"integer"},"caloriesPercentage":{"format":"double","type":"number"},"carbs":{"format":"double","type":"number"},"protein":{"format":"double","type":"number"},"fat":{"format":"double","type":"number"}},"type":"object"},"NutritionGoalsDTO":{"properties":{"adjustedCalories":{"format":"int32","type":"integer"},"adjustedCarbs":{"format":"double","type":"number"},"adjustedFat":{"format":"double","type":"number"},"adjustedProtein":{"format":"double","type":"number"},"calories":{"format":"int32","type":"integer"},"carbs":{"format":"double","type":"number"},"fat":{"format":"double","type":"number"},"protein":{"format":"double","type":"number"}},"type":"object"},"LocalTime":{"properties":{"hour":{"format":"int32","type":"integer"},"minute":{"format":"int32","type":"integer"},"nano":{"format":"int32","type":"integer"},"second":{"format":"int32","type":"integer"}},"type":"object"},"FoodDTO":{"properties":{"foodImages":{"items":{"$ref":"#/components/schemas/FoodImageDTO"},"type":"array"},"foodMetaData":{"$ref":"#/components/schemas/FoodMetadataDTO"},"isFavorite":{"type":"boolean"},"nutritionContents":{"items":{"$ref":"#/components/schemas/NutritionContentDTO"},"type":"array"}},"type":"object"},"FoodImageDTO":{"properties":{"imageType":{"type":"string"},"imageUrl":{"type":"string"}},"type":"object"},"FoodMetadataDTO":{"properties":{"brandName":{"type":"string"},"customFoodType":{"type":"string"},"foodId":{"type":"string"},"foodImageUrl":{"type":"string"},"foodName":{"type":"string"},"foodType":{"type":"string"},"imageUuid":{"type":"string"},"languageCode":{"type":"string"},"regionCode":{"type":"string"},"source":{"type":"string"}},"type":"object"},"NutritionContentDTO":{"properties":{"addedSugars":{"format":"double","type":"number"},"calcium":{"format":"double","type":"number"},"calories":{"format":"int32","type":"integer"},"carbs":{"format":"double","type":"number"},"cholesterol":{"format":"double","type":"number"},"fat":{"format":"double","type":"number"},"fiber":{"format":"double","type":"number"},"iron":{"format":"double","type":"number"},"monounsaturatedFat":{"format":"double","type":"number"},"numberOfUnits":{"format":"double","type":"number"},"polyunsaturatedFat":{"format":"double","type":"number"},"potassium":{"format":"double","type":"number"},"protein":{"format":"double","type":"number"},"saturatedFat":{"format":"double","type":"number"},"servingId":{"type":"string"},"servingUnit":{"type":"string"},"sodium":{"format":"double","type":"number"},"sugar":{"format":"double","type":"number"},"transFat":{"format":"double","type":"number"},"unitHasServing":{"type":"boolean"},"vitaminA":{"format":"double","type":"number"},"vitaminC":{"format":"double","type":"number"},"vitaminD":{"format":"double","type":"number"}},"type":"object"},"MealDetailsDTO":{"properties":{"loggedFoods":{"items":{"$ref":"#/components/schemas/LoggedFoodDTO"},"type":"array"},"meal":{"$ref":"#/components/schemas/MealDTO"},"mealNutritionContent":{"$ref":"#/components/schemas/ThinNutritionContentDTO"},"mealNutritionGoals":{"$ref":"#/components/schemas/NutritionGoalsDTO"}},"type":"object"},"LoggedFoodDTO":{"properties":{"customMealId":{"format":"int64","type":"integer"},"foodImages":{"items":{"$ref":"#/components/schemas/FoodImageDTO"},"type":"array"},"foodInactive":{"type":"boolean"},"foodMetaData":{"$ref":"#/components/schemas/FoodMetadataDTO"},"id":{"type":"string"},"isFavorite":{"type":"boolean"},"logCategory":{"type":"string"},"logId":{"type":"string"},"logSource":{"type":"string"},"logTimestamp":{"format":"date-time","type":"string"},"mealDateTimeWithOffset":{"format":"date-time","type":"string"},"mealId":{"format":"int64","type":"integer"},"mealTime":{"format":"time","type":"string"},"nutritionContent":{"$ref":"#/components/schemas/NutritionContentDTO"},"servingQty":{"format":"double","type":"number"},"type":{"type":"string"}},"type":"object"},"MealDTO":{"properties":{"defaultMealName":{"type":"string"},"displayOrder":{"format":"int32","type":"integer"},"endTime":{"$ref":"#/components/schemas/LocalTime"},"goals":{"$ref":"#/components/schemas/NutritionGoalsDTO"},"mealId":{"format":"int64","type":"integer"},"mealIndex":{"format":"int32","type":"integer"},"mealName":{"type":"string"},"startTime":{"$ref":"#/components/schemas/LocalTime"},"translated":{"type":"boolean"}},"type":"object"},"MenstrualCycleSummaryDTO":{"properties":{"analysis":{"allOf":[{"$ref":"#/components/schemas/MenstrualCycleAnalysisDTO"}]},"currentPhase":{"format":"int32","type":"integer"},"cycleType":{"type":"string"},"dayInCycle":{"format":"int32","type":"integer"},"daysUntilNextPhase":{"format":"int32","type":"integer"},"deliveryDate":{"allOf":[{"$ref":"#/components/schemas/ConnectDate"}]},"dueDate":{"allOf":[{"$ref":"#/components/schemas/ConnectDate"}]},"educationContentMod":{"format":"int32","type":"integer"},"endDate":{"allOf":[{"$ref":"#/components/schemas/ConnectDate"}]},"feedbackPhrase":{"type":"string"},"fertileWindowStart":{"format":"int32","type":"integer"},"isSkinTempMct":{"type":"boolean"},"lengthOfCurrentPhase":{"format":"int32","type":"integer"},"lengthOfFertileWindow":{"format":"int32","type":"integer"},"lutealPhaseStart":{"format":"int32","type":"integer"},"numberOfWeek":{"format":"int32","type":"integer"},"overlapCycleList":{"items":{"$ref":"#/components/schemas/OverlapCycle"},"type":"array"},"periodLength":{"format":"int32","type":"integer"},"predictedCycle":{"type":"boolean"},"predictedCycleLength":{"format":"int32","type":"integer"},"predictedOvulationDate":{"allOf":[{"$ref":"#/components/schemas/ConnectDate"}]},"pregnancyCycle":{"type":"boolean"},"startDate":{"allOf":[{"$ref":"#/components/schemas/ConnectDate"}]}},"type":"object"},"MenstrualCycleAnalysisDTO":{"properties":{"cycleTypeAnalysis":{"allOf":[{"$ref":"#/components/schemas/CycleTypeAnalysisDTO"}]},"perimenopauseDetected":{"type":"boolean"}},"type":"object"},"CycleTypeAnalysisDTO":{"properties":{"cycleLengthDeviationDays":{"format":"int32","type":"integer"},"cycleStartDate":{"$ref":"#/components/schemas/ConnectDate"},"cycleType":{"type":"string"},"cycleVariability":{"format":"int32","type":"integer"},"cycleVariabilityClassifier":{"type":"string"},"follicularLengthDeviationDays":{"format":"int32","type":"integer"},"hasAmenorrhea":{"type":"boolean"},"isAtypical":{"type":"boolean"},"lutealLengthDeviationDays":{"format":"int32","type":"integer"},"medianCycleLength":{"format":"int32","type":"integer"},"medianCycleLengthClassifier":{"type":"string"},"periodLengthDeviationDays":{"format":"int32","type":"integer"},"prolongedPeriods":{"format":"int32","type":"integer"},"prolongedPeriodsClassifier":{"type":"string"}},"type":"object"},"OverlapCycle":{"properties":{"periodLength":{"format":"int32","type":"integer"},"startDate":{"$ref":"#/components/schemas/ConnectDate"}},"type":"object"},"DetailedMenstrualCycleDayDTO":{"properties":{"dayLog":{"allOf":[{"$ref":"#/components/schemas/DailyMenstrualCycleLogDTO"}]},"daySummary":{"allOf":[{"$ref":"#/components/schemas/MenstrualCycleSummaryDTO"}]},"weightGoals":{"allOf":[{"$ref":"#/components/schemas/WeightGoalRangeDTO"}]}},"type":"object"},"DailyMenstrualCycleLogDTO":{"properties":{"babyMovements":{"items":{"$ref":"#/components/schemas/BabyMovementDTO"},"type":"array"},"calendarDate":{"$ref":"#/components/schemas/ConnectDate"},"discharge":{"items":{"type":"string"},"type":"array"},"flow":{"type":"string"},"hasBabyMovement":{"type":"boolean"},"hasGlucoseLog":{"type":"boolean"},"moods":{"items":{"type":"string"},"type":"array"},"notes":{"type":"string"},"ovulationDay":{"type":"boolean"},"reportTimestamp":{"$ref":"#/components/schemas/ConnectTimestamp"},"sexDrive":{"type":"string"},"sexualActivity":{"type":"string"},"symptoms":{"items":{"type":"string"},"type":"array"},"userProfilePk":{"format":"int64","type":"integer"}},"type":"object"},"BabyMovementDTO":{"properties":{"count":{"format":"int32","type":"integer"},"duration":{"format":"int32","type":"integer"},"movementType":{"type":"string"},"startTimestamp":{"$ref":"#/components/schemas/ConnectTimestamp"}},"type":"object"},"WeightGoalRangeDTO":{"properties":{"highWeightGoalInGrams":{"format":"double","type":"number"},"lowWeightGoalInGrams":{"format":"double","type":"number"},"weekNum":{"format":"int32","type":"integer"}},"type":"object"},"DailySleepDTO":{"type":"object","properties":{"id":{"type":"integer","format":"int64"},"userProfilePK":{"type":"integer","format":"int64"},"calendarDate":{"type":"string"},"sleepTimeSeconds":{"type":"integer","format":"int32"},"napTimeSeconds":{"type":"integer","format":"int32"},"sleepWindowConfirmed":{"type":"boolean"},"sleepWindowConfirmationType":{"type":"string"},"sleepStartTimestampGMT":{"type":"string","format":"date-time"},"sleepEndTimestampGMT":{"type":"string","format":"date-time"},"sleepStartTimestampLocal":{"type":"string","format":"date-time"},"sleepEndTimestampLocal":{"type":"string","format":"date-time"},"autoSleepStartTimestampGMT":{"type":"string","format":"date-time"},"autoSleepEndTimestampGMT":{"type":"string","format":"date-time"},"sleepQualityTypePK":{"type":"string"},"sleepResultTypePK":{"type":"string"},"unmeasurableSleepSeconds":{"type":"integer","format":"int32"},"deepSleepSeconds":{"type":"integer","format":"int32"},"lightSleepSeconds":{"type":"integer","format":"int32"},"remSleepSeconds":{"type":"integer","format":"int32"},"awakeSleepSeconds":{"type":"integer","format":"int32"},"deviceRemCapable":{"type":"boolean"},"sleepFromDevice":{"type":"boolean"},"averageSpO2Value":{"type":"number","format":"double"},"lowestSpO2Value":{"type":"integer","format":"int32"},"highestSpO2Value":{"type":"integer","format":"int32"},"numberOfEventsBelowThreshold":{"type":"integer","format":"int32"},"averageSpO2HRSleep":{"type":"number","format":"double"},"spo2Threshold":{"type":"integer","format":"int32"},"averageRespirationValue":{"type":"number","format":"double"},"lowestRespirationValue":{"type":"number","format":"float"},"highestRespirationValue":{"type":"number","format":"float"},"awakeCount":{"type":"integer","format":"int32"},"avgSleepStress":{"type":"number","format":"double"},"ageGroup":{"type":"string"},"avgHeartRate":{"type":"number","format":"double"},"sleepScoreFeedback":{"type":"string"},"sleepScoreInsight":{"type":"string"},"sleepScorePersonalizedInsight":{"type":"string"},"sleepScores":{"type":"object","additionalProperties":{"$ref":"#/components/schemas/SleepScoreItem"}},"userNote":{"type":"string"},"kidSleepNote":{"type":"string"},"sleepVersion":{"type":"integer","format":"int32"},"sleepNeed":{"allOf":[{"$ref":"#/components/schemas/SleepNeedDTO"}]},"nextSleepNeed":{"allOf":[{"$ref":"#/components/schemas/SleepNeedDTO"}]},"dailyNapDTOS":{"type":"array","items":{"$ref":"#/components/schemas/DailyNapDTO"}},"breathingDisruptionSeverity":{"type":"string"},"sleepAlignment":{"allOf":[{"$ref":"#/components/schemas/SleepAlignmentDto"}]}}},"SleepScoreItem":{"type":"object","properties":{"value":{"type":"integer","format":"int32"},"qualifierKey":{"type":"string"},"optimalStart":{"type":"number","format":"double"},"optimalEnd":{"type":"number","format":"double"},"idealStartInSeconds":{"type":"number","format":"double"},"idealEndInSeconds":{"type":"number","format":"double"}}},"SleepNeedDTO":{"type":"object","properties":{"userProfilePk":{"type":"integer","format":"int64"},"calendarDate":{"type":"string","format":"date"},"deviceId":{"type":"integer","format":"int64"},"timestampGmt":{"type":"string","format":"date-time"},"baseline":{"type":"integer","format":"int32"},"actual":{"type":"integer","format":"int32"},"feedback":{"type":"string"},"trainingFeedback":{"type":"string"},"sleepHistoryAdjustment":{"type":"string"},"hrvAdjustment":{"type":"string"},"napAdjustment":{"type":"string"},"displayedForTheDay":{"type":"boolean"},"recommendedBedtimeStartMins":{"type":"integer","format":"int32"},"recommendedBedtimeEndMins":{"type":"integer","format":"int32"},"preferredActivityTracker":{"type":"boolean"}}},"DailyNapDTO":{"type":"object","properties":{"userProfilePK":{"type":"integer","format":"int64"},"deviceId":{"type":"integer","format":"int64"},"calendarDate":{"type":"string","format":"date"},"napTimeSec":{"type":"integer","format":"int32"},"napStartTimestampGMT":{"type":"string","format":"date-time"},"napEndTimestampGMT":{"type":"string","format":"date-time"},"napFeedback":{"type":"string"},"napSource":{"type":"integer","format":"int32"},"napStartTimeOffset":{"type":"integer","format":"int32"},"napEndTimeOffset":{"type":"integer","format":"int32"},"createTimestampGMT":{"type":"string","format":"date-time"},"updateTimestampGMT":{"type":"string","format":"date-time"}}},"SleepAlignmentDto":{"type":"object","properties":{"userId":{"type":"integer","format":"int64"},"calendarDate":{"type":"string","format":"date"},"deviceId":{"type":"integer","format":"int64"},"isPreferredActivityTracker":{"type":"boolean"},"sleepNeedBaselineMins":{"type":"integer","format":"int32"},"optimalSleepWindowStartMins":{"type":"integer","format":"int32"},"optimalSleepWindowEndMins":{"type":"integer","format":"int32"},"status":{"type":"string"},"optimalSleepWindowMidpointMins":{"type":"integer","format":"int32"},"lastSleepMidpointMins":{"type":"integer","format":"int32"}}},"UserSettingsDTO":{"type":"object","properties":{"displayName":{"type":"string"},"preferredLocale":{"type":"string"},"measurementSystem":{"type":"string"},"firstDayOfWeek":{"allOf":[{"$ref":"#/components/schemas/DayOfWeekDTO"}]},"numberFormat":{"type":"string"},"timeFormat":{"allOf":[{"$ref":"#/components/schemas/UnitFormatDTO"}]},"dateFormat":{"allOf":[{"$ref":"#/components/schemas/UnitFormatDTO"}]},"powerFormat":{"allOf":[{"$ref":"#/components/schemas/UnitFormatDTO"}]},"heartRateFormat":{"allOf":[{"$ref":"#/components/schemas/UnitFormatDTO"}]},"timeZone":{"type":"string"},"hydrationMeasurementUnit":{"type":"string"},"hydrationContainers":{"type":"array","items":{"$ref":"#/components/schemas/HydrationContainer"}},"glucoseMeasurementUnit":{"type":"string"},"golfDistanceUnit":{"type":"string"},"golfElevationUnit":{"type":"string"},"golfSpeedUnit":{"type":"string"},"wheelchairModeEnabled":{"type":"boolean"},"availableTrainingDays":{"type":"array","items":{"type":"string"}},"preferredLongTrainingDays":{"type":"array","items":{"type":"string"}}}},"DayOfWeekDTO":{"type":"object","properties":{"dayId":{"type":"integer","format":"int32"},"dayName":{"type":"string"},"sortOrder":{"type":"integer","format":"int32"},"isPossibleFirstDay":{"type":"boolean"}}},"UnitFormatDTO":{"type":"object","properties":{"formatId":{"type":"integer","format":"int64"},"formatKey":{"type":"string"},"minFraction":{"type":"integer","format":"int32"},"maxFraction":{"type":"integer","format":"int32"},"groupingUsed":{"type":"boolean"},"displayFormat":{"type":"string"}}},"HydrationContainer":{"type":"object","properties":{"name":{"type":"string"},"volume":{"type":"integer","format":"int32"},"unit":{"type":"string"}}},"UserDailyHydrationDTO":{"type":"object","properties":{"userId":{"type":"integer","format":"int64"},"calendarDate":{"type":"string","format":"date"},"valueInML":{"type":"number","format":"double"},"goalInML":{"type":"number","format":"double"},"lastEntryTimestampLocal":{"type":"string","format":"date-time"},"sweatLossInML":{"type":"number","format":"double"},"activityIntakeInML":{"type":"number","format":"double"}}},"StepsDailyStatDTO":{"type":"object","properties":{"calendarDate":{"type":"string","format":"date"},"totalSteps":{"type":"integer","format":"int32"},"totalDistance":{"type":"integer","format":"int32"},"stepGoal":{"type":"integer","format":"int32"}}},"MultiValueWellnessChartItemDTO":{"type":"object","properties":{"calendarDate":{"type":"string","format":"date"},"values":{"type":"object","additionalProperties":{"type":"number"}}}},"UserDailySummaryDto":{"type":"object","properties":{"userProfileId":{"type":"integer","format":"int64"},"displayName":{"type":"string"},"totalKilocalories":{"type":"number","format":"double"},"activeKilocalories":{"type":"number","format":"double"},"bmrKilocalories":{"type":"number","format":"double"},"consumedKilocalories":{"type":"number","format":"double"},"remainingKilocalories":{"type":"number","format":"double"},"totalSteps":{"type":"integer","format":"int32"},"netCalorieGoal":{"type":"integer","format":"int32"},"totalDistanceMeters":{"type":"integer","format":"int32"},"wellnessDistanceMeters":{"type":"integer","format":"int32"},"userDailySummaryId":{"type":"integer","format":"int64"},"calendarDate":{"type":"string","format":"date"},"uuid":{"type":"string"},"dailyStepGoal":{"type":"integer","format":"int32"},"dailyPushesGoal":{"type":"integer","format":"int32"},"totalPushDistance":{"type":"integer","format":"int32"},"totalPushes":{"type":"integer","format":"int32"},"wellnessStartTimeGmt":{"type":"string","format":"date-time"},"wellnessStartTimeLocal":{"type":"string","format":"date-time"},"wellnessEndTimeGmt":{"type":"string","format":"date-time"},"wellnessEndTimeLocal":{"type":"string","format":"date-time"},"durationInMilliseconds":{"type":"integer","format":"int64"},"wellnessDescription":{"type":"string"},"highlyActiveSeconds":{"type":"integer","format":"int32"},"activeSeconds":{"type":"integer","format":"int32"},"sedentarySeconds":{"type":"integer","format":"int32"},"sleepingSeconds":{"type":"integer","format":"int32"},"includesWellnessData":{"type":"boolean"},"includesActivityData":{"type":"boolean"},"includesCalorieConsumedData":{"type":"boolean"},"moderateIntensityMinutes":{"type":"integer","format":"int32"},"vigorousIntensityMinutes":{"type":"integer","format":"int32"},"floorsAscendedInMeters":{"type":"number","format":"double"},"floorsDescendedInMeters":{"type":"number","format":"double"},"floorsAscended":{"type":"number","format":"double"},"floorsDescended":{"type":"number","format":"double"},"intensityMinutesGoal":{"type":"integer","format":"int32"},"userFloorsAscendedGoal":{"type":"integer","format":"int32"},"minHeartRate":{"type":"integer","format":"int32"},"maxHeartRate":{"type":"integer","format":"int32"},"restingHeartRate":{"type":"integer","format":"int32"},"lastSevenDaysAvgRestingHeartRate":{"type":"integer","format":"int32"},"source":{"type":"string"},"averageStressLevel":{"type":"integer","format":"int32"},"maxStressLevel":{"type":"integer","format":"int32"},"stressDuration":{"type":"integer","format":"int32"},"restStressDuration":{"type":"integer","format":"int32"},"activityStressDuration":{"type":"integer","format":"int32"},"uncategorizedStressDuration":{"type":"integer","format":"int32"},"totalStressDuration":{"type":"integer","format":"int32"},"lowStressDuration":{"type":"integer","format":"int32"},"mediumStressDuration":{"type":"integer","format":"int32"},"highStressDuration":{"type":"integer","format":"int32"},"stressPercentage":{"type":"number","format":"double"},"restStressPercentage":{"type":"number","format":"double"},"activityStressPercentage":{"type":"number","format":"double"},"uncategorizedStressPercentage":{"type":"number","format":"double"},"lowStressPercentage":{"type":"number","format":"double"},"mediumStressPercentage":{"type":"number","format":"double"},"highStressPercentage":{"type":"number","format":"double"},"stressQualifier":{"type":"string"},"measurableAwakeDuration":{"type":"integer","format":"int32"},"measurableAsleepDuration":{"type":"integer","format":"int32"},"lastSyncTimestampGMT":{"type":"string","format":"date-time"},"minAvgHeartRate":{"type":"integer","format":"int32"},"maxAvgHeartRate":{"type":"integer","format":"int32"},"bodyBatteryChargedValue":{"type":"integer","format":"int32"},"bodyBatteryDrainedValue":{"type":"integer","format":"int32"},"bodyBatteryHighestValue":{"type":"integer","format":"int32"},"bodyBatteryLowestValue":{"type":"integer","format":"int32"},"bodyBatteryMostRecentValue":{"type":"integer","format":"int32"},"bodyBatteryDuringSleep":{"type":"integer","format":"int32"},"bodyBatteryAtWakeTime":{"type":"integer","format":"int32"},"bodyBatteryVersion":{"type":"number","format":"double"},"abnormalHeartRateAlertsCount":{"type":"integer","format":"int32"},"averageSpo2":{"type":"number","format":"double"},"lowestSpo2":{"type":"integer","format":"int32"},"latestSpo2":{"type":"integer","format":"int32"},"latestSpo2ReadingTimeGmt":{"type":"string","format":"date-time"},"latestSpo2ReadingTimeLocal":{"type":"string","format":"date-time"},"averageMonitoringEnvironmentAltitude":{"type":"number","format":"double"},"bodyBatteryDynamicFeedbackEvent":{"allOf":[{"$ref":"#/components/schemas/BodyBatteryDynamicFeedbackEventDTO"}]},"endOfDayBodyBatteryDynamicFeedbackEvent":{"allOf":[{"$ref":"#/components/schemas/BodyBatteryDynamicFeedbackEventDTO"}]},"bodyBatteryActivityEventList":{"type":"array","items":{"$ref":"#/components/schemas/BodyBatteryActivityEventDTO"}},"isJetLagDay":{"type":"boolean"},"jetLagTripName":{"type":"string"},"hydrationValueInML":{"type":"number","format":"double"},"hydrationGoalInML":{"type":"number","format":"double"},"avgWakingRespirationValue":{"type":"number","format":"double"},"highestRespirationValue":{"type":"number","format":"double"},"lowestRespirationValue":{"type":"number","format":"double"},"latestRespirationValue":{"type":"number","format":"double"},"latestRespirationTimeGMT":{"type":"string","format":"date-time"},"respirationAlgorithmVersion":{"type":"integer","format":"int32"}}},"BodyBatteryDynamicFeedbackEventDTO":{"type":"object","properties":{"eventTimestampGmt":{"type":"string","format":"date-time"},"bodyBatteryLevel":{"type":"string"},"feedbackShortType":{"type":"string"},"feedbackLongType":{"type":"string"}}},"BodyBatteryActivityEventDTO":{"type":"object","properties":{"eventType":{"type":"string"},"eventStartTimeGmt":{"type":"string","format":"date-time"},"timezoneOffset":{"type":"integer","format":"int32"},"durationInMilliseconds":{"type":"integer","format":"int64"},"bodyBatteryImpact":{"type":"integer","format":"int32"},"feedbackType":{"type":"string"},"shortFeedback":{"type":"string"}}},"ApiDocumentListUserDailySummaryV2DTO":{"type":"object","properties":{"data":{"type":"array","items":{"$ref":"#/components/schemas/UserDailySummaryV2DTO"}}}},"UserDailySummaryV2DTO":{"type":"object","properties":{"uuid":{"type":"string","format":"uuid"},"userProfilePk":{"type":"integer","format":"int64"},"calendarDate":{"type":"string","format":"date"},"source":{"type":"string"},"includesWellnessData":{"type":"boolean"},"includesActivityData":{"type":"boolean"},"wellnessChronology":{"$ref":"#/components/schemas/WellnessChronologyV2DTO"},"movement":{"$ref":"#/components/schemas/MovementV2DTO"},"calories":{"$ref":"#/components/schemas/CaloriesV2DTO"},"heartRate":{"$ref":"#/components/schemas/HeartRateV2DTO"},"intensityMinutes":{"$ref":"#/components/schemas/IntensityMinutesV2DTO"},"stress":{"$ref":"#/components/schemas/StressV2DTO"},"bodyBattery":{"$ref":"#/components/schemas/BodyBatteryV2DTO"},"hydration":{"$ref":"#/components/schemas/HydrationV2DTO"},"respiration":{"$ref":"#/components/schemas/RespirationV2DTO"},"pulseOx":{"$ref":"#/components/schemas/PulseOxV2DTO"},"jetLag":{"$ref":"#/components/schemas/JetLagV2DTO"}}},"WellnessChronologyV2DTO":{"type":"object","properties":{"startTimestampGmt":{"type":"string","format":"date-time"},"startTimestampLocal":{"type":"string","format":"date-time"},"endTimestampGmt":{"type":"string","format":"date-time"},"endTimestampLocal":{"type":"string","format":"date-time"},"totalDurationInMillis":{"type":"integer","format":"int32"}}},"MovementV2DTO":{"type":"object","properties":{"steps":{"$ref":"#/components/schemas/MovementValueV2DTO"},"pushes":{"$ref":"#/components/schemas/MovementValueV2DTO"},"floorsAscended":{"$ref":"#/components/schemas/MovementValueV2DTO"},"floorsDescended":{"$ref":"#/components/schemas/MovementValueV2DTO"}}},"MovementValueV2DTO":{"type":"object","properties":{"goal":{"type":"integer","format":"int32"},"value":{"type":"integer","format":"int32"},"distanceInMeters":{"type":"number","format":"double"}}},"CaloriesV2DTO":{"type":"object","properties":{"burnedResting":{"type":"integer","format":"int32"},"burnedActive":{"type":"integer","format":"int32"},"burnedTotal":{"type":"integer","format":"int32"},"consumedGoal":{"type":"integer","format":"int32"},"consumedValue":{"type":"integer","format":"int32"},"consumedRemaining":{"type":"integer","format":"int32"}}},"HeartRateV2DTO":{"type":"object","properties":{"minValue":{"type":"integer","format":"int32"},"maxValue":{"type":"integer","format":"int32"},"restingValue":{"type":"integer","format":"int32"},"alertCount":{"type":"integer","format":"int32"}}},"IntensityMinutesV2DTO":{"type":"object","properties":{"goal":{"type":"integer","format":"int32"},"moderate":{"type":"integer","format":"int32"},"vigorous":{"type":"integer","format":"int32"}}},"StressV2DTO":{"type":"object","properties":{"avgLevel":{"type":"integer","format":"int32"},"maxLevel":{"type":"integer","format":"int32"},"restProportion":{"type":"number","format":"double"},"activityProportion":{"type":"number","format":"double"},"uncategorizedProportion":{"type":"number","format":"double"},"lowStressProportion":{"type":"number","format":"double"},"mediumStressProportion":{"type":"number","format":"double"},"highStressProportion":{"type":"number","format":"double"},"qualifier":{"type":"string"},"totalDurationInMillis":{"type":"integer","format":"int32"},"restDurationInMillis":{"type":"integer","format":"int32"},"activityDurationInMillis":{"type":"integer","format":"int32"},"uncategorizedDurationInMillis":{"type":"integer","format":"int32"},"lowStressDurationInMillis":{"type":"integer","format":"int32"},"mediumStressDurationInMillis":{"type":"integer","format":"int32"},"highStressDurationInMillis":{"type":"integer","format":"int32"}}},"BodyBatteryV2DTO":{"type":"object","properties":{"minValue":{"type":"integer","format":"int32"},"maxValue":{"type":"integer","format":"int32"},"chargedValue":{"type":"integer","format":"int32"},"drainedValue":{"type":"integer","format":"int32"},"latestValue":{"type":"integer","format":"int32"},"endOfDayValue":{"type":"integer","format":"int32"},"featureVersion":{"type":"string"},"dynamicFeedbackEvent":{"$ref":"#/components/schemas/BodyBatteryDynamicFeedbackEventDTO"},"endOfDayDynamicFeedbackEvent":{"$ref":"#/components/schemas/BodyBatteryDynamicFeedbackEventDTO"},"activityEvents":{"type":"array","items":{"$ref":"#/components/schemas/BodyBatteryActivityEventV2DTO"}}}},"BodyBatteryActivityEventV2DTO":{"type":"object","properties":{"eventType":{"type":"string"},"eventStartTimeGmt":{"type":"string","format":"date-time"},"eventStartTimeLocal":{"type":"string","format":"date-time"},"bodyBatteryImpact":{"type":"integer","format":"int32"},"feedbackType":{"type":"string"},"shortFeedback":{"type":"string"},"deviceId":{"type":"integer","format":"int64"},"activityName":{"type":"string"},"activityType":{"type":"string"},"activityId":{"type":"integer","format":"int64"},"durationInMillis":{"type":"integer","format":"int32"}}},"HydrationV2DTO":{"type":"object","properties":{"goalInMl":{"type":"integer","format":"int32"},"goalInFractionalMl":{"type":"number","format":"double"},"consumedInFractionalMl":{"type":"number","format":"double"}}},"RespirationV2DTO":{"type":"object","properties":{"avgValue":{"type":"integer","format":"int32"},"maxValue":{"type":"integer","format":"int32"},"minValue":{"type":"integer","format":"int32"},"latestValue":{"type":"integer","format":"int32"},"latestTimestampGmt":{"type":"string","format":"date-time"},"algorithmVersion":{"type":"integer","format":"int32"}}},"PulseOxV2DTO":{"type":"object","properties":{"avgValue":{"type":"integer","format":"int32"},"minValue":{"type":"integer","format":"int32"},"latestValue":{"type":"integer","format":"int32"},"latestTimestampGmt":{"type":"string","format":"date-time"},"latestTimestampLocal":{"type":"string","format":"date-time"},"avgAltitudeInMeters":{"type":"number","format":"double"}}},"JetLagV2DTO":{"type":"object","properties":{"tripName":{"type":"string"}}},"DateWeightDTO":{"type":"object","properties":{"date":{"type":"number"},"calendarDate":{"type":"string"},"weight":{"type":"number","format":"double"},"bmi":{"type":"number","format":"double"},"bodyFat":{"type":"number","format":"double"},"bodyWater":{"type":"number","format":"double"},"boneMass":{"type":"integer","format":"int32"},"muscleMass":{"type":"integer","format":"int32"},"physiqueRating":{"type":"integer","format":"int32"},"visceralFat":{"type":"integer","format":"int32"},"metabolicAge":{"type":"number","format":"double"},"timestampGMT":{"type":"number"},"weightDelta":{"type":"number","format":"double"}}},"WeightRangeDTO":{"type":"object","properties":{"dailyWeightSummaries":{"type":"array","items":{"$ref":"#/components/schemas/DailyWeightSummary"}},"totalAverage":{"allOf":[{"$ref":"#/components/schemas/WeightAverageDTO"}]},"previousDateWeight":{"allOf":[{"$ref":"#/components/schemas/DateWeightDTO"}]},"nextDateWeight":{"allOf":[{"$ref":"#/components/schemas/DateWeightDTO"}]}}},"DailyWeightSummary":{"type":"object","properties":{"summaryDate":{"type":"string"},"numOfWeightEntries":{"type":"integer","format":"int32"},"minWeight":{"type":"number","format":"double"},"maxWeight":{"type":"number","format":"double"},"latestWeight":{"allOf":[{"$ref":"#/components/schemas/DateWeightDTO"}]},"allWeightMetrics":{"type":"array","items":{"$ref":"#/components/schemas/DateWeightDTO"}}}},"WeightAverageDTO":{"type":"object","properties":{"from":{"type":"number"},"until":{"type":"number"},"weight":{"type":"number","format":"double"},"bmi":{"type":"number","format":"double"},"bodyFat":{"type":"number","format":"double"},"bodyWater":{"type":"number","format":"double"},"boneMass":{"type":"integer","format":"int32"},"muscleMass":{"type":"integer","format":"int32"},"physiqueRating":{"type":"integer","format":"int32"},"visceralFat":{"type":"integer","format":"int32"},"metabolicAge":{"type":"number","format":"double"}}},"BodyBatteryDailyReportDTO":{"type":"object","properties":{"date":{"type":"string","format":"date"},"charged":{"type":"integer","format":"int32"},"drained":{"type":"integer","format":"int32"},"startTimestampGMT":{"type":"string","format":"date-time"},"endTimestampGMT":{"type":"string","format":"date-time"},"startTimestampLocal":{"type":"string","format":"date-time"},"endTimestampLocal":{"type":"string","format":"date-time"},"bodyBatteryValuesArray":{"type":"array","items":{"type":"array","items":{"type":"object"}}},"bodyBatteryValueDescriptorDTOList":{"type":"array","items":{"$ref":"#/components/schemas/BodyBatteryValueDescriptorDTO"}},"bodyBatteryDynamicFeedbackEvent":{"$ref":"#/components/schemas/BodyBatteryDynamicFeedbackEventDTO"},"bodyBatteryActivityEvent":{"type":"array","items":{"$ref":"#/components/schemas/BodyBatteryActivityEventDTO"}},"endOfDayBodyBatteryDynamicFeedbackEvent":{"$ref":"#/components/schemas/BodyBatteryDynamicFeedbackEventDTO"}}},"BodyBatteryValueDescriptorDTO":{"type":"object","properties":{"bodyBatteryValueDescriptorIndex":{"type":"integer","format":"int32"},"bodyBatteryValueDescriptorKey":{"type":"string"}}},"DailySpO2AndAcclimationDTO":{"type":"object","properties":{"userProfilePK":{"type":"integer","format":"int64"},"calendarDate":{"type":"string"},"startTimestampGMT":{"type":"string"},"endTimestampGMT":{"type":"string"},"startTimestampLocal":{"type":"string"},"endTimestampLocal":{"type":"string"},"sleepStartTimestampGMT":{"type":"string"},"sleepEndTimestampGMT":{"type":"string"},"sleepStartTimestampLocal":{"type":"string"},"sleepEndTimestampLocal":{"type":"string"},"tomorrowSleepStartTimestampGMT":{"type":"string"},"tomorrowSleepEndTimestampGMT":{"type":"string"},"tomorrowSleepStartTimestampLocal":{"type":"string"},"tomorrowSleepEndTimestampLocal":{"type":"string"},"averageSpO2":{"type":"number","format":"double"},"lowestSpO2":{"type":"integer","format":"int32"},"lastSevenDaysAvgSpO2":{"type":"number","format":"double"},"latestSpO2":{"type":"integer","format":"int32"},"latestSpO2TimestampGMT":{"type":"string"},"latestSpO2TimestampLocal":{"type":"string"},"avgSleepSpO2":{"type":"number","format":"double"},"avgTomorrowSleepSpO2":{"type":"number","format":"double"},"spO2SingleValuesDescriptorList":{"type":"array","items":{"$ref":"#/components/schemas/SPO2ValueDescriptorDTO"}},"spO2SingleValues":{"type":"array","items":{"type":"array","items":{"type":"object"}}},"spO2HourlyAveragesDescriptorList":{"type":"array","items":{"$ref":"#/components/schemas/SPO2AcclimationValueDescriptorDTO"}},"spO2HourlyAverages":{"type":"array","items":{"type":"array","items":{"type":"object"}}},"monitoringEnvironmentValuesDescriptorList":{"type":"array","items":{"$ref":"#/components/schemas/MonitoringEnvironmentValueDescriptorDTO"}},"monitoringEnvironmentValues":{"type":"array","items":{"type":"array","items":{"type":"object"}}}}},"SPO2ValueDescriptorDTO":{"type":"object","properties":{"spo2ValueDescriptorIndex":{"type":"integer","format":"int32"},"spo2ValueDescriptorKey":{"type":"string"}}},"SPO2AcclimationValueDescriptorDTO":{"type":"object","properties":{"spo2ValueDescIndex":{"type":"integer","format":"int32"},"spo2ValueDescKey":{"type":"string"}}},"MonitoringEnvironmentValueDescriptorDTO":{"type":"object","properties":{"monEnvValueDescIndex":{"type":"integer","format":"int32"},"monEnvValueDescKey":{"type":"string"}}},"DailyHeartRateDTO":{"type":"object","properties":{"userProfilePK":{"type":"integer","format":"int64"},"calendarDate":{"$ref":"#/components/schemas/ConnectDate"},"startTimestampGMT":{"$ref":"#/components/schemas/ConnectTimestamp"},"endTimestampGMT":{"$ref":"#/components/schemas/ConnectTimestamp"},"startTimestampLocal":{"$ref":"#/components/schemas/ConnectTimestamp"},"endTimestampLocal":{"$ref":"#/components/schemas/ConnectTimestamp"},"maxHeartRate":{"type":"integer","format":"int32"},"minHeartRate":{"type":"integer","format":"int32"},"restingHeartRate":{"type":"integer","format":"int32"},"lastSevenDaysAvgRestingHeartRate":{"type":"integer","format":"int32"},"abnormalHrThresholdValue":{"type":"integer","format":"int32"},"lowAbnormalHrThresholdValue":{"type":"integer","format":"int32"},"abnormalHRValuesArray":{"type":"array","items":{"type":"array","items":{"type":"object"}}},"heartRateValueDescriptors":{"type":"array","items":{"$ref":"#/components/schemas/HeartRateValueDescriptorDTO"}},"heartRateValues":{"type":"array","items":{"type":"array","items":{"type":"object"}}}}},"HeartRateValueDescriptorDTO":{"type":"object","properties":{"index":{"type":"integer","format":"int32"},"key":{"type":"string"}}},"WellnessActivitySummaryDTO":{"type":"object","properties":{"userProfilePk":{"type":"integer","format":"int64"},"activityUuid":{"allOf":[{"$ref":"#/components/schemas/GarminUUID"}]},"calendarDate":{"allOf":[{"$ref":"#/components/schemas/ConnectDate"}]},"rulePK":{"type":"integer","format":"int64"},"activityName":{"type":"string"},"notes":{"type":"string"},"wellnessActivityType":{"type":"string"},"startTimestampGMT":{"allOf":[{"$ref":"#/components/schemas/ConnectTimestamp"}]},"endTimestampGMT":{"allOf":[{"$ref":"#/components/schemas/ConnectTimestamp"}]},"startTimestampLocal":{"allOf":[{"$ref":"#/components/schemas/ConnectTimestamp"}]},"endTimestampLocal":{"allOf":[{"$ref":"#/components/schemas/ConnectTimestamp"}]},"summaryTypeDataList":{"type":"array","items":{"$ref":"#/components/schemas/SummaryTypeDataDTO"}},"timeInZoneList":{"type":"array","items":{"$ref":"#/components/schemas/TimeInZoneDTO"}},"deviceMetaData":{"allOf":[{"$ref":"#/components/schemas/DeviceMetaDataDTO"}]}}},"SummaryTypeDataDTO":{"type":"object","properties":{"summaryType":{"type":"string"},"minValue":{"type":"number","format":"double"},"maxValue":{"type":"number","format":"double"},"avgValue":{"type":"number","format":"double"}}},"TimeInZoneDTO":{"type":"object","properties":{"zoneNumber":{"type":"integer","format":"int32"},"millisInZone":{"type":"integer","format":"int32"},"zoneLowBoundary":{"type":"integer","format":"int32"}}},"DeviceMetaDataDTO":{"type":"object","properties":{"deviceId":{"type":"integer","format":"int64"},"deviceTypeId":{"type":"integer","format":"int64"},"deviceVersionId":{"type":"integer","format":"int64"},"deviceVersion":{"type":"string"},"deviceName":{"type":"string"}}},"GarminUUID":{"type":"object","properties":{"leastSignificantBits":{"type":"integer","format":"int64"},"mostSignificantBits":{"type":"integer","format":"int64"},"baseUUID":{"type":"string","format":"uuid"}}}};
