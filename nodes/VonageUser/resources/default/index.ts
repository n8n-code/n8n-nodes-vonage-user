import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "User Ctrl Get Users",
					"value": "User Ctrl Get Users",
					"action": "Get account users data by account ID",
					"description": "Get account users data by account ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/accounts/{{$parameter[\"account_id\"]}}/users"
						}
					}
				},
				{
					"name": "User Ctrl Get User By ID",
					"value": "User Ctrl Get User By ID",
					"action": "Get user data by account ID and user ID",
					"description": "Get user data by account ID and user ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/accounts/{{$parameter[\"account_id\"]}}/users/{{$parameter[\"user_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/accounts/{account_id}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"User Ctrl Get Users"
					]
				}
			}
		},
		{
			"displayName": "Account Id",
			"name": "account_id",
			"required": true,
			"description": "The Vonage Business Cloud account ID",
			"default": 451496,
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"User Ctrl Get Users"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"description": "Number of records per page",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"User Ctrl Get Users"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Current page number",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"User Ctrl Get Users"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "Filter by first name",
			"default": "John",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"User Ctrl Get Users"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "Filter by last name",
			"default": "Smith",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"User Ctrl Get Users"
					]
				}
			}
		},
		{
			"displayName": "Login Name",
			"name": "login_name",
			"description": "Filter by login name",
			"default": "jsmith",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "login_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"User Ctrl Get Users"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "Filter by email address",
			"default": "john.smith@example.com",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"User Ctrl Get Users"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_bearerauth",
			"type": "string",
			"default": "",
			"description": "HTTP bearer authentication for bearerAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"User Ctrl Get Users"
					]
				}
			}
		},
		{
			"displayName": "GET /api/accounts/{account_id}/users/{user_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"User Ctrl Get User By ID"
					]
				}
			}
		},
		{
			"displayName": "Account Id",
			"name": "account_id",
			"required": true,
			"description": "The Vonage Business Cloud account ID",
			"default": 451496,
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"User Ctrl Get User By ID"
					]
				}
			}
		},
		{
			"displayName": "User Id",
			"name": "user_id",
			"required": true,
			"description": "The Vonage Business Cloud user ID",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"User Ctrl Get User By ID"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_bearerauth",
			"type": "string",
			"default": "",
			"description": "HTTP bearer authentication for bearerAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"User Ctrl Get User By ID"
					]
				}
			}
		},
];
