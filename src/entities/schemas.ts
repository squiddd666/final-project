import { EntitySchema } from 'typeorm';
export const schemas = [
    {
        "name": "students",
        "columns": {
            "studentId": {
                "type": "int",
                "primary": true,
                "generated": true
            },
            "firstName": {
                "type": "varchar",
                "nullable": false,
                "length": 50
            },
            "lastName": {
                "type": "varchar",
                "nullable": false,
                "length": 50
            },
            "email": {
                "type": "varchar",
                "nullable": false,
                "length": 100,
                "unique": true
            },
            "yearLevel": {
                "type": "tinyint",
                "nullable": false
            }
        },
        "relations": {}
    },
    {
        "name": "teachers",
        "columns": {
            "teacherId": {
                "type": "int",
                "primary": true,
                "generated": true
            },
            "firstName": {
                "type": "varchar",
                "nullable": false,
                "length": 50
            },
            "lastName": {
                "type": "varchar",
                "nullable": false,
                "length": 50
            },
            "email": {
                "type": "varchar",
                "nullable": false,
                "length": 100,
                "unique": true
            }
        },
        "relations": {}
    },
    {
        "name": "courses",
        "columns": {
            "courseId": {
                "type": "int",
                "primary": true,
                "generated": true
            },
            "courseName": {
                "type": "varchar",
                "nullable": false,
                "length": 100
            },
            "description": {
                "type": "varchar",
                "nullable": true,
                "length": 255
            },
            "teacherId": {
                "type": "int",
                "nullable": false
            }
        },
        "relations": {
            "teacherIdRef": {
                "type": "many-to-one",
                "target": "teachers",
                "joinColumn": {
                    "name": "teacherId"
                },
                "onDelete": "RESTRICT"
            }
        }
    },
    {
        "name": "enrollments",
        "columns": {
            "enrollmentId": {
                "type": "int",
                "primary": true,
                "generated": true
            },
            "studentId": {
                "type": "int",
                "nullable": false
            },
            "courseId": {
                "type": "int",
                "nullable": false
            },
            "dateEnrolled": {
                "type": "date",
                "nullable": false
            },
            "status": {
                "type": "varchar",
                "nullable": false,
                "length": 20,
                "default": "Active"
            }
        },
        "relations": {
            "studentIdRef": {
                "type": "many-to-one",
                "target": "students",
                "joinColumn": {
                    "name": "studentId"
                },
                "onDelete": "RESTRICT"
            },
            "courseIdRef": {
                "type": "many-to-one",
                "target": "courses",
                "joinColumn": {
                    "name": "courseId"
                },
                "onDelete": "RESTRICT"
            }
        }
    },
    {
        "name": "attendances",
        "columns": {
            "attendanceId": {
                "type": "int",
                "primary": true,
                "generated": true
            },
            "enrollmentId": {
                "type": "int",
                "nullable": false
            },
            "attendanceDate": {
                "type": "date",
                "nullable": false
            },
            "status": {
                "type": "varchar",
                "nullable": false,
                "length": 15
            }
        },
        "relations": {
            "enrollmentIdRef": {
                "type": "many-to-one",
                "target": "enrollments",
                "joinColumn": {
                    "name": "enrollmentId"
                },
                "onDelete": "RESTRICT"
            }
        }
    },
    {
        "name": "grades",
        "columns": {
            "gradeId": {
                "type": "int",
                "primary": true,
                "generated": true
            },
            "enrollmentId": {
                "type": "int",
                "nullable": false
            },
            "teacherId": {
                "type": "int",
                "nullable": false
            },
            "gradeValue": {
                "type": "decimal",
                "nullable": false,
                "precision": 5,
                "scale": 2
            },
            "dateRecorded": {
                "type": "date",
                "nullable": false
            }
        },
        "relations": {
            "enrollmentIdRef": {
                "type": "many-to-one",
                "target": "enrollments",
                "joinColumn": {
                    "name": "enrollmentId"
                },
                "onDelete": "RESTRICT"
            },
            "teacherIdRef": {
                "type": "many-to-one",
                "target": "teachers",
                "joinColumn": {
                    "name": "teacherId"
                },
                "onDelete": "RESTRICT"
            }
        }
    },
    {
        "name": "accounts",
        "columns": {
            "id": {
                "type": "int",
                "primary": true,
                "generated": true
            },
            "email": {
                "type": "varchar",
                "length": 100,
                "unique": true
            },
            "passwordHash": {
                "type": "varchar",
                "length": 255
            },
            "role": {
                "type": "enum",
                "enum": [
                    "admin",
                    "teacher",
                    "student"
                ]
            },
            "studentId": {
                "type": "int",
                "nullable": true,
                "unique": true
            },
            "teacherId": {
                "type": "int",
                "nullable": true,
                "unique": true
            }
        },
        "relations": {
            "studentIdRef": {
                "type": "many-to-one",
                "target": "students",
                "joinColumn": {
                    "name": "studentId"
                }
            },
            "teacherIdRef": {
                "type": "many-to-one",
                "target": "teachers",
                "joinColumn": {
                    "name": "teacherId"
                }
            }
        }
    }
].map(o => new EntitySchema(o as any));
