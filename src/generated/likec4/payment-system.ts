/* prettier-ignore-start */
/* eslint-disable */

/******************************************************************************
 * This file was generated
 * DO NOT EDIT MANUALLY!
 ******************************************************************************/

import { LikeC4Model } from 'likec4/model'
import type { Aux, SpecAux } from 'likec4/model';

export type $Specs = SpecAux<
  // Element kinds
  | "actor"
  | "component"
  | "container"
  | "database"
  | "external"
  | "queue"
  | "system",
  // Deployment kinds
  | "cluster"
  | "environment"
  | "managedService"
  | "region",
  // Relationship kinds
  | "async"
  | "sync",
  // Tags
  never,
  // Metadata keys
  never
>

export type $Aux = Aux<
  "layouted",
  // Elements
  | "customer"
  | "externalPsp"
  | "observability"
  | "paymentPlatform"
  | "paymentPlatform.apiGateway"
  | "paymentPlatform.authService"
  | "paymentPlatform.ledgerService"
  | "paymentPlatform.messageBroker"
  | "paymentPlatform.paymentService"
  | "paymentPlatform.paymentsDb"
  | "paymentPlatform.settlementWorker"
  | "paymentPlatform.paymentService.intentController"
  | "paymentPlatform.paymentService.outboxPublisher"
  | "paymentPlatform.paymentService.pspAdapter"
  | "paymentPlatform.paymentService.stateEngine",
  // Deployments
  | "prod"
  | "prod.usEast"
  | "prod.usEast.dataTier"
  | "prod.usEast.edge"
  | "prod.usEast.eks"
  | "prod.usEast.dataTier.kafkaCluster"
  | "prod.usEast.dataTier.pgPrimary"
  | "prod.usEast.edge.apiGateway"
  | "prod.usEast.eks.authPod"
  | "prod.usEast.eks.ledgerPod"
  | "prod.usEast.eks.payPod"
  | "prod.usEast.eks.workerPod",
  // Views
  | "containers"
  | "deployment"
  | "index"
  | "payment_components"
  | "processing_flow",
  // Project ID
  "payment-system",
  $Specs
>

export type $ElementId = $Aux['ElementId']
export type $DeploymentId = $Aux['DeploymentId']
export type $ViewId = $Aux['ViewId']

export type $ElementKind = $Aux['ElementKind']
export type $RelationKind = $Aux['RelationKind']
export type $DeploymentKind = $Aux['DeploymentKind']
export type $Tag = $Aux['Tag']
export type $Tags = readonly $Aux['Tag'][]
export type $MetadataKey = $Aux['MetadataKey']


export const likec4model: LikeC4Model<$Aux> = new LikeC4Model({
  _stage: 'layouted',
  projectId: 'payment-system',
  project: {
    id: 'payment-system',
    title: 'Cryogen Reference Payment Platform',
  },
  specification: {
    tags: {},
    elements: {
      actor: {
        style: {
          shape: 'person',
          color: 'slate',
        },
      },
      system: {
        style: {
          color: 'indigo',
        },
      },
      external: {
        style: {
          color: 'muted',
        },
      },
      container: {
        style: {
          color: 'primary',
        },
      },
      component: {
        style: {
          color: 'secondary',
        },
      },
      database: {
        style: {
          shape: 'storage',
          color: 'sky',
        },
      },
      queue: {
        style: {
          shape: 'queue',
          color: 'amber',
        },
      },
    },
    relationships: {
      sync: {
        line: 'solid',
      },
      async: {
        line: 'dashed',
        color: 'amber',
      },
    },
    deployments: {
      environment: {
        style: {},
      },
      region: {
        style: {},
      },
      cluster: {
        style: {},
      },
      managedService: {
        style: {},
      },
    },
    customColors: {},
  },
  elements: {
    customer: {
      style: {
        shape: 'person',
        color: 'slate',
      },
      description: {
        txt: 'Initiates checkout and receives payment confirmation.',
      },
      title: 'Merchant Customer',
      kind: 'actor',
      id: 'customer',
    },
    externalPsp: {
      style: {
        color: 'muted',
      },
      description: {
        txt: 'Third-party acquiring bank and card authorization rail.',
      },
      title: 'External Card Network / PSP',
      kind: 'external',
      id: 'externalPsp',
    },
    observability: {
      style: {
        color: 'indigo',
      },
      description: {
        txt: 'OpenTelemetry collector, structured logs, and SLO alerts.',
      },
      title: 'Observability Stack',
      kind: 'system',
      id: 'observability',
    },
    paymentPlatform: {
      style: {
        color: 'indigo',
      },
      description: {
        txt: 'Idempotent payment orchestration, double-entry ledger, and async settlement.',
      },
      title: 'Payment Processing Platform',
      kind: 'system',
      id: 'paymentPlatform',
    },
    'paymentPlatform.apiGateway': {
      style: {
        color: 'primary',
      },
      technology: 'Edge Proxy / WAF',
      description: {
        txt: 'Terminates TLS, enforces rate limits, and routes requests.',
      },
      title: 'API Gateway',
      kind: 'container',
      id: 'paymentPlatform.apiGateway',
    },
    'paymentPlatform.authService': {
      style: {
        color: 'primary',
      },
      technology: 'OIDC / JWT',
      description: {
        txt: 'Validates merchant API keys and short-lived bearer tokens.',
      },
      title: 'Auth Service',
      kind: 'container',
      id: 'paymentPlatform.authService',
    },
    'paymentPlatform.paymentService': {
      style: {
        color: 'primary',
      },
      technology: 'Go / gRPC',
      description: {
        txt: 'Coordinates idempotent payment intents and PSP authorization.',
      },
      title: 'Payment Service',
      kind: 'container',
      id: 'paymentPlatform.paymentService',
    },
    'paymentPlatform.ledgerService': {
      style: {
        color: 'primary',
      },
      technology: 'Rust / Double-Entry',
      description: {
        txt: 'Maintains immutable debit/credit journal entries.',
      },
      title: 'Ledger Service',
      kind: 'container',
      id: 'paymentPlatform.ledgerService',
    },
    'paymentPlatform.paymentsDb': {
      style: {
        shape: 'storage',
        color: 'sky',
      },
      technology: 'PostgreSQL 17',
      description: {
        txt: 'Stores payment intents, outbox rows, and double-entry postings.',
      },
      title: 'Payments & Ledger DB',
      kind: 'database',
      id: 'paymentPlatform.paymentsDb',
    },
    'paymentPlatform.messageBroker': {
      style: {
        shape: 'queue',
        color: 'amber',
      },
      technology: 'Kafka / Redpanda',
      description: {
        txt: 'Durable partitioned log for settlement and webhook events.',
      },
      title: 'Event Broker',
      kind: 'queue',
      id: 'paymentPlatform.messageBroker',
    },
    'paymentPlatform.settlementWorker': {
      style: {
        color: 'primary',
      },
      technology: 'Worker Pool',
      description: {
        txt: 'Consumes authorized events and reconciles batch payouts.',
      },
      title: 'Settlement Worker',
      kind: 'container',
      id: 'paymentPlatform.settlementWorker',
    },
    'paymentPlatform.paymentService.intentController': {
      style: {
        color: 'secondary',
      },
      description: {
        txt: 'Validates idempotency keys and request schemas.',
      },
      title: 'Intent Controller',
      kind: 'component',
      id: 'paymentPlatform.paymentService.intentController',
    },
    'paymentPlatform.paymentService.stateEngine': {
      style: {
        color: 'secondary',
      },
      description: {
        txt: 'Enforces valid transitions: Created -> Authorized -> Captured.',
      },
      title: 'Payment State Machine',
      kind: 'component',
      id: 'paymentPlatform.paymentService.stateEngine',
    },
    'paymentPlatform.paymentService.outboxPublisher': {
      style: {
        color: 'secondary',
      },
      description: {
        txt: 'Atomically records domain events alongside state mutations.',
      },
      title: 'Transactional Outbox',
      kind: 'component',
      id: 'paymentPlatform.paymentService.outboxPublisher',
    },
    'paymentPlatform.paymentService.pspAdapter': {
      style: {
        color: 'secondary',
      },
      description: {
        txt: 'Circuit-broken adapter to external card networks.',
      },
      title: 'PSP Client Adapter',
      kind: 'component',
      id: 'paymentPlatform.paymentService.pspAdapter',
    },
  },
  relations: {
    '17uf5xs': {
      line: 'solid',
      title: 'HTTPS POST /v1/payments',
      source: {
        model: 'customer',
      },
      target: {
        model: 'paymentPlatform.apiGateway',
      },
      kind: 'sync',
      id: '17uf5xs',
    },
    '1gwcjva': {
      line: 'solid',
      title: 'ISO-8583 / HTTPS auth',
      source: {
        model: 'paymentPlatform.paymentService.pspAdapter',
      },
      target: {
        model: 'externalPsp',
      },
      kind: 'sync',
      id: '1gwcjva',
    },
    '16smojn': {
      line: 'solid',
      title: 'batch capture',
      source: {
        model: 'paymentPlatform.settlementWorker',
      },
      target: {
        model: 'externalPsp',
      },
      kind: 'sync',
      id: '16smojn',
    },
    '1r5whdz': {
      line: 'solid',
      title: 'verifies token',
      source: {
        model: 'paymentPlatform.apiGateway',
      },
      target: {
        model: 'paymentPlatform.authService',
      },
      kind: 'sync',
      id: '1r5whdz',
    },
    wi16my: {
      line: 'solid',
      title: 'routes /v1/payments',
      source: {
        model: 'paymentPlatform.apiGateway',
      },
      target: {
        model: 'paymentPlatform.paymentService',
      },
      kind: 'sync',
      id: 'wi16my',
    },
    zvp95g: {
      line: 'solid',
      title: 'reads/writes intents + outbox',
      source: {
        model: 'paymentPlatform.paymentService',
      },
      target: {
        model: 'paymentPlatform.paymentsDb',
      },
      kind: 'sync',
      id: 'zvp95g',
    },
    uwfqg3: {
      line: 'solid',
      title: 'posts balanced entries',
      source: {
        model: 'paymentPlatform.paymentService',
      },
      target: {
        model: 'paymentPlatform.ledgerService',
      },
      kind: 'sync',
      id: 'uwfqg3',
    },
    '136hlbe': {
      line: 'solid',
      title: 'appends journal rows',
      source: {
        model: 'paymentPlatform.ledgerService',
      },
      target: {
        model: 'paymentPlatform.paymentsDb',
      },
      kind: 'sync',
      id: '136hlbe',
    },
    '1t926rt': {
      line: 'dashed',
      color: 'amber',
      title: 'publishes PaymentAuthorized',
      source: {
        model: 'paymentPlatform.paymentService',
      },
      target: {
        model: 'paymentPlatform.messageBroker',
      },
      kind: 'async',
      id: '1t926rt',
    },
    '40jphw': {
      line: 'dashed',
      color: 'amber',
      title: 'delivers event',
      source: {
        model: 'paymentPlatform.messageBroker',
      },
      target: {
        model: 'paymentPlatform.settlementWorker',
      },
      kind: 'async',
      id: '40jphw',
    },
    idzzjo: {
      line: 'solid',
      title: 'marks settled',
      source: {
        model: 'paymentPlatform.settlementWorker',
      },
      target: {
        model: 'paymentPlatform.paymentsDb',
      },
      kind: 'sync',
      id: 'idzzjo',
    },
    '38rqj4': {
      line: 'solid',
      title: 'emits traces & metrics',
      source: {
        model: 'paymentPlatform.paymentService',
      },
      target: {
        model: 'observability',
      },
      kind: 'sync',
      id: '38rqj4',
    },
    '14059rj': {
      line: 'solid',
      title: 'emits lag & retry metrics',
      source: {
        model: 'paymentPlatform.settlementWorker',
      },
      target: {
        model: 'observability',
      },
      kind: 'sync',
      id: '14059rj',
    },
    '1mcl3': {
      source: {
        model: 'paymentPlatform.paymentService.intentController',
      },
      target: {
        model: 'paymentPlatform.paymentService.stateEngine',
      },
      id: '1mcl3',
      title: 'transitions',
    },
    '13ghaqb': {
      source: {
        model: 'paymentPlatform.paymentService.stateEngine',
      },
      target: {
        model: 'paymentPlatform.paymentService.outboxPublisher',
      },
      id: '13ghaqb',
      title: 'appends event',
    },
    '142gyld': {
      source: {
        model: 'paymentPlatform.paymentService.stateEngine',
      },
      target: {
        model: 'paymentPlatform.paymentService.pspAdapter',
      },
      id: '142gyld',
      title: 'authorizes',
    },
  },
  globals: {
    predicates: {},
    dynamicPredicates: {},
    styles: {},
  },
  views: {
    index: {
      _type: 'element',
      tags: null,
      links: null,
      _stage: 'layouted',
      sourcePath: 'payment-system.c4',
      description: null,
      title: 'System Context — Payment Platform',
      id: 'index',
      autoLayout: {
        direction: 'TB',
      },
      hash: 'LpJJl95g9ZZhcCyeT6NRmqSYQY5h_elQIsDdQ8zQc4Q',
      bounds: {
        x: 0,
        y: 0,
        width: 750,
        height: 830,
      },
      nodes: [
        {
          id: 'customer',
          parent: null,
          level: 0,
          children: [],
          inEdges: [],
          outEdges: [
            '1ij3xbf',
          ],
          title: 'Merchant Customer',
          modelRef: 'customer',
          shape: 'person',
          color: 'slate',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Initiates checkout and receives payment confirmation.',
          },
          tags: [],
          kind: 'actor',
          x: 215,
          y: 0,
          width: 320,
          height: 180,
          labelBBox: {
            x: 25,
            y: 56,
            width: 271,
            height: 65,
          },
        },
        {
          id: 'paymentPlatform',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            '1ij3xbf',
          ],
          outEdges: [
            '1mmdx5t',
            '1c4op9u',
          ],
          title: 'Payment Processing Platform',
          modelRef: 'paymentPlatform',
          shape: 'rectangle',
          color: 'indigo',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Idempotent payment orchestration, double-entry ledger, and async settlement.',
          },
          tags: [],
          kind: 'system',
          navigateTo: 'containers',
          x: 215,
          y: 325,
          width: 320,
          height: 180,
          labelBBox: {
            x: 26,
            y: 47,
            width: 267,
            height: 83,
          },
        },
        {
          id: 'externalPsp',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            '1mmdx5t',
          ],
          outEdges: [],
          title: 'External Card Network / PSP',
          modelRef: 'externalPsp',
          shape: 'rectangle',
          color: 'muted',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Third-party acquiring bank and card authorization rail.',
          },
          tags: [],
          kind: 'external',
          x: 0,
          y: 650,
          width: 320,
          height: 180,
          labelBBox: {
            x: 29,
            y: 56,
            width: 262,
            height: 65,
          },
        },
        {
          id: 'observability',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            '1c4op9u',
          ],
          outEdges: [],
          title: 'Observability Stack',
          modelRef: 'observability',
          shape: 'rectangle',
          color: 'indigo',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'OpenTelemetry collector, structured logs, and SLO alerts.',
          },
          tags: [],
          kind: 'system',
          x: 430,
          y: 650,
          width: 320,
          height: 180,
          labelBBox: {
            x: 21,
            y: 56,
            width: 278,
            height: 65,
          },
        },
      ],
      edges: [
        {
          id: '1ij3xbf',
          source: 'customer',
          target: 'paymentPlatform',
          label: 'HTTPS POST /v1/payments',
          points: [
            [
              375,
              180,
            ],
            [
              375,
              222,
            ],
            [
              375,
              272,
            ],
            [
              375,
              315,
            ],
          ],
          labelBBox: {
            x: 375,
            y: 241,
            width: 184,
            height: 25,
          },
          parent: null,
          relations: [
            '17uf5xs',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: '1mmdx5t',
          source: 'paymentPlatform',
          target: 'externalPsp',
          label: '[...]',
          points: [
            [
              316,
              505,
            ],
            [
              288,
              547,
            ],
            [
              254,
              598,
            ],
            [
              225,
              642,
            ],
          ],
          labelBBox: {
            x: 274,
            y: 566,
            width: 33,
            height: 25,
          },
          parent: null,
          relations: [
            '1gwcjva',
            '16smojn',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: '1c4op9u',
          source: 'paymentPlatform',
          target: 'observability',
          label: '[...]',
          points: [
            [
              434,
              505,
            ],
            [
              462,
              547,
            ],
            [
              496,
              598,
            ],
            [
              525,
              642,
            ],
          ],
          labelBBox: {
            x: 489,
            y: 566,
            width: 33,
            height: 25,
          },
          parent: null,
          relations: [
            '38rqj4',
            '14059rj',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
      ],
    },
    containers: {
      _type: 'element',
      tags: null,
      links: null,
      viewOf: 'paymentPlatform',
      _stage: 'layouted',
      sourcePath: 'payment-system.c4',
      description: null,
      title: 'Containers — Payment Processing Platform',
      id: 'containers',
      autoLayout: {
        direction: 'TB',
      },
      hash: 'UtD6jYW2maAvwHXXaIgoiRU0f_AqNnwXaPl3j9P5-uM',
      bounds: {
        x: 0,
        y: 0,
        width: 1662,
        height: 1862,
      },
      nodes: [
        {
          id: 'customer',
          parent: null,
          level: 0,
          children: [],
          inEdges: [],
          outEdges: [
            '1o82hk5',
          ],
          title: 'Merchant Customer',
          modelRef: 'customer',
          shape: 'person',
          color: 'slate',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Initiates checkout and receives payment confirmation.',
          },
          tags: [],
          kind: 'actor',
          x: 506,
          y: 0,
          width: 320,
          height: 180,
          labelBBox: {
            x: 25,
            y: 56,
            width: 271,
            height: 65,
          },
        },
        {
          id: 'paymentPlatform',
          parent: null,
          level: 0,
          children: [
            'paymentPlatform.apiGateway',
            'paymentPlatform.authService',
            'paymentPlatform.paymentService',
            'paymentPlatform.ledgerService',
            'paymentPlatform.messageBroker',
            'paymentPlatform.settlementWorker',
            'paymentPlatform.paymentsDb',
          ],
          inEdges: [
            '1o82hk5',
          ],
          outEdges: [
            '1j8liq0',
            'w4xt5n',
            '5036dw',
            '1ehaeh3',
          ],
          title: 'Payment Processing Platform',
          modelRef: 'paymentPlatform',
          shape: 'rectangle',
          color: 'indigo',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Idempotent payment orchestration, double-entry ledger, and async settlement.',
          },
          tags: [],
          kind: 'system',
          depth: 1,
          x: 360,
          y: 273,
          width: 942,
          height: 1581,
          labelBBox: {
            x: 6,
            y: 0,
            width: 198,
            height: 15,
          },
        },
        {
          id: 'paymentPlatform.apiGateway',
          parent: 'paymentPlatform',
          level: 1,
          children: [],
          inEdges: [
            '1o82hk5',
          ],
          outEdges: [
            '1r64y3j',
            'sf9gwd',
          ],
          title: 'API Gateway',
          modelRef: 'paymentPlatform.apiGateway',
          shape: 'rectangle',
          color: 'primary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Terminates TLS, enforces rate limits, and routes requests.',
          },
          tags: [],
          technology: 'Edge Proxy / WAF',
          kind: 'container',
          x: 506,
          y: 334,
          width: 320,
          height: 180,
          labelBBox: {
            x: 21,
            y: 46,
            width: 278,
            height: 85,
          },
        },
        {
          id: 'paymentPlatform.authService',
          parent: 'paymentPlatform',
          level: 1,
          children: [],
          inEdges: [
            '1r64y3j',
          ],
          outEdges: [],
          title: 'Auth Service',
          modelRef: 'paymentPlatform.authService',
          shape: 'rectangle',
          color: 'primary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Validates merchant API keys and short-lived bearer tokens.',
          },
          tags: [],
          technology: 'OIDC / JWT',
          kind: 'container',
          x: 400,
          y: 659,
          width: 320,
          height: 180,
          labelBBox: {
            x: 26,
            y: 46,
            width: 267,
            height: 85,
          },
        },
        {
          id: 'paymentPlatform.paymentService',
          parent: 'paymentPlatform',
          level: 1,
          children: [],
          inEdges: [
            'sf9gwd',
          ],
          outEdges: [
            'k7qb2l',
            'lsy3cy',
            '1r37rz9',
            '1j8liq0',
            'w4xt5n',
          ],
          title: 'Payment Service',
          modelRef: 'paymentPlatform.paymentService',
          shape: 'rectangle',
          color: 'primary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Coordinates idempotent payment intents and PSP authorization.',
          },
          tags: [],
          technology: 'Go / gRPC',
          kind: 'container',
          navigateTo: 'payment_components',
          x: 830,
          y: 659,
          width: 320,
          height: 180,
          labelBBox: {
            x: 23,
            y: 46,
            width: 273,
            height: 85,
          },
        },
        {
          id: 'paymentPlatform.ledgerService',
          parent: 'paymentPlatform',
          level: 1,
          children: [],
          inEdges: [
            'k7qb2l',
          ],
          outEdges: [
            '1gm0bp',
          ],
          title: 'Ledger Service',
          modelRef: 'paymentPlatform.ledgerService',
          shape: 'rectangle',
          color: 'primary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Maintains immutable debit/credit journal entries.',
          },
          tags: [],
          technology: 'Rust / Double-Entry',
          kind: 'container',
          x: 400,
          y: 984,
          width: 320,
          height: 180,
          labelBBox: {
            x: 26,
            y: 46,
            width: 268,
            height: 85,
          },
        },
        {
          id: 'paymentPlatform.messageBroker',
          parent: 'paymentPlatform',
          level: 1,
          children: [],
          inEdges: [
            '1r37rz9',
          ],
          outEdges: [
            't16yhl',
          ],
          title: 'Event Broker',
          modelRef: 'paymentPlatform.messageBroker',
          shape: 'queue',
          color: 'amber',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Durable partitioned log for settlement and webhook events.',
          },
          tags: [],
          technology: 'Kafka / Redpanda',
          kind: 'queue',
          x: 830,
          y: 988,
          width: 320,
          height: 172,
          labelBBox: {
            x: 35,
            y: 42,
            width: 250,
            height: 85,
          },
        },
        {
          id: 'paymentPlatform.settlementWorker',
          parent: 'paymentPlatform',
          level: 1,
          children: [],
          inEdges: [
            't16yhl',
          ],
          outEdges: [
            '1at7oe',
            '5036dw',
            '1ehaeh3',
          ],
          title: 'Settlement Worker',
          modelRef: 'paymentPlatform.settlementWorker',
          shape: 'rectangle',
          color: 'primary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Consumes authorized events and reconciles batch payouts.',
          },
          tags: [],
          technology: 'Worker Pool',
          kind: 'container',
          x: 767,
          y: 1309,
          width: 320,
          height: 180,
          labelBBox: {
            x: 46,
            y: 46,
            width: 227,
            height: 85,
          },
        },
        {
          id: 'paymentPlatform.paymentsDb',
          parent: 'paymentPlatform',
          level: 1,
          children: [],
          inEdges: [
            'lsy3cy',
            '1gm0bp',
            '1at7oe',
          ],
          outEdges: [],
          title: 'Payments & Ledger DB',
          modelRef: 'paymentPlatform.paymentsDb',
          shape: 'storage',
          color: 'sky',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Stores payment intents, outbox rows, and double-entry postings.',
          },
          tags: [],
          technology: 'PostgreSQL 17',
          kind: 'database',
          x: 767,
          y: 1634,
          width: 320,
          height: 180,
          labelBBox: {
            x: 20,
            y: 46,
            width: 280,
            height: 85,
          },
        },
        {
          id: 'externalPsp',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            '1j8liq0',
            '5036dw',
          ],
          outEdges: [],
          title: 'External Card Network / PSP',
          modelRef: 'externalPsp',
          shape: 'rectangle',
          color: 'muted',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Third-party acquiring bank and card authorization rail.',
          },
          tags: [],
          kind: 'external',
          x: 1342,
          y: 1634,
          width: 320,
          height: 180,
          labelBBox: {
            x: 29,
            y: 56,
            width: 262,
            height: 65,
          },
        },
        {
          id: 'observability',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            'w4xt5n',
            '1ehaeh3',
          ],
          outEdges: [],
          title: 'Observability Stack',
          modelRef: 'observability',
          shape: 'rectangle',
          color: 'indigo',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'OpenTelemetry collector, structured logs, and SLO alerts.',
          },
          tags: [],
          kind: 'system',
          x: 0,
          y: 1634,
          width: 320,
          height: 180,
          labelBBox: {
            x: 21,
            y: 56,
            width: 278,
            height: 65,
          },
        },
      ],
      edges: [
        {
          id: '1o82hk5',
          source: 'customer',
          target: 'paymentPlatform.apiGateway',
          label: 'HTTPS POST /v1/payments',
          points: [
            [
              666,
              180,
            ],
            [
              666,
              224,
            ],
            [
              666,
              278,
            ],
            [
              666,
              324,
            ],
          ],
          labelBBox: {
            x: 666,
            y: 241,
            width: 184,
            height: 25,
          },
          parent: null,
          relations: [
            '17uf5xs',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: '1r64y3j',
          source: 'paymentPlatform.apiGateway',
          target: 'paymentPlatform.authService',
          label: 'verifies token',
          points: [
            [
              637,
              514,
            ],
            [
              623,
              556,
            ],
            [
              607,
              606,
            ],
            [
              592,
              649,
            ],
          ],
          labelBBox: {
            x: 617,
            y: 575,
            width: 97,
            height: 25,
          },
          parent: 'paymentPlatform',
          relations: [
            '1r5whdz',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: 'sf9gwd',
          source: 'paymentPlatform.apiGateway',
          target: 'paymentPlatform.paymentService',
          label: 'routes /v1/payments',
          points: [
            [
              755,
              514,
            ],
            [
              798,
              557,
            ],
            [
              850,
              608,
            ],
            [
              894,
              652,
            ],
          ],
          labelBBox: {
            x: 838,
            y: 575,
            width: 144,
            height: 25,
          },
          parent: 'paymentPlatform',
          relations: [
            'wi16my',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: 'k7qb2l',
          source: 'paymentPlatform.paymentService',
          target: 'paymentPlatform.ledgerService',
          label: 'posts balanced entries',
          points: [
            [
              872,
              839,
            ],
            [
              814,
              882,
            ],
            [
              745,
              934,
            ],
            [
              687,
              978,
            ],
          ],
          labelBBox: {
            x: 788,
            y: 900,
            width: 155,
            height: 25,
          },
          parent: 'paymentPlatform',
          relations: [
            'uwfqg3',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: 'lsy3cy',
          source: 'paymentPlatform.paymentService',
          target: 'paymentPlatform.paymentsDb',
          label: 'reads/writes intents + outbox',
          points: [
            [
              1150,
              825,
            ],
            [
              1177,
              845,
            ],
            [
              1202,
              870,
            ],
            [
              1218,
              899,
            ],
            [
              1242,
              943,
            ],
            [
              1417,
              572,
            ],
            [
              1205,
              1164,
            ],
            [
              1194,
              1195,
            ],
            [
              1172,
              1193,
            ],
            [
              1161,
              1224,
            ],
            [
              1120,
              1335,
            ],
            [
              1189,
              1381,
            ],
            [
              1142,
              1489,
            ],
            [
              1120,
              1541,
            ],
            [
              1080,
              1589,
            ],
            [
              1042,
              1628,
            ],
          ],
          labelBBox: {
            x: 1162,
            y: 1225,
            width: 197,
            height: 25,
          },
          parent: 'paymentPlatform',
          relations: [
            'zvp95g',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: '1r37rz9',
          source: 'paymentPlatform.paymentService',
          target: 'paymentPlatform.messageBroker',
          label: 'publishes PaymentAuthorized',
          points: [
            [
              990,
              839,
            ],
            [
              990,
              882,
            ],
            [
              990,
              934,
            ],
            [
              990,
              978,
            ],
          ],
          labelBBox: {
            x: 991,
            y: 900,
            width: 201,
            height: 25,
          },
          parent: 'paymentPlatform',
          relations: [
            '1t926rt',
          ],
          color: 'amber',
          line: 'dashed',
          head: 'normal',
          kind: 'async',
        },
        {
          id: '1gm0bp',
          source: 'paymentPlatform.ledgerService',
          target: 'paymentPlatform.paymentsDb',
          label: 'appends journal rows',
          points: [
            [
              538,
              1164,
            ],
            [
              521,
              1252,
            ],
            [
              510,
              1389,
            ],
            [
              565,
              1489,
            ],
            [
              607,
              1565,
            ],
            [
              684,
              1620,
            ],
            [
              757,
              1657,
            ],
          ],
          labelBBox: {
            x: 566,
            y: 1387,
            width: 147,
            height: 25,
          },
          parent: 'paymentPlatform',
          relations: [
            '136hlbe',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: '1at7oe',
          source: 'paymentPlatform.settlementWorker',
          target: 'paymentPlatform.paymentsDb',
          label: 'marks settled',
          points: [
            [
              927,
              1489,
            ],
            [
              927,
              1530,
            ],
            [
              927,
              1580,
            ],
            [
              927,
              1623,
            ],
          ],
          labelBBox: {
            x: 928,
            y: 1550,
            width: 99,
            height: 25,
          },
          parent: 'paymentPlatform',
          relations: [
            'idzzjo',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: 't16yhl',
          source: 'paymentPlatform.messageBroker',
          target: 'paymentPlatform.settlementWorker',
          label: 'delivers event',
          points: [
            [
              873,
              1160,
            ],
            [
              855,
              1179,
            ],
            [
              838,
              1201,
            ],
            [
              828,
              1224,
            ],
            [
              817,
              1250,
            ],
            [
              822,
              1276,
            ],
            [
              835,
              1300,
            ],
          ],
          labelBBox: {
            x: 828,
            y: 1225,
            width: 100,
            height: 25,
          },
          parent: 'paymentPlatform',
          relations: [
            '40jphw',
          ],
          color: 'amber',
          line: 'dashed',
          head: 'normal',
          kind: 'async',
        },
        {
          id: '1j8liq0',
          source: 'paymentPlatform.paymentService',
          target: 'externalPsp',
          label: 'ISO-8583 / HTTPS auth',
          points: [
            [
              1150,
              803,
            ],
            [
              1199,
              826,
            ],
            [
              1249,
              857,
            ],
            [
              1284,
              899,
            ],
            [
              1462,
              1112,
            ],
            [
              1496,
              1456,
            ],
            [
              1502,
              1624,
            ],
          ],
          labelBBox: {
            x: 1450,
            y: 1225,
            width: 162,
            height: 25,
          },
          parent: null,
          relations: [
            '1gwcjva',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: 'w4xt5n',
          source: 'paymentPlatform.paymentService',
          target: 'observability',
          label: 'emits traces & metrics',
          points: [
            [
              830,
              818,
            ],
            [
              812,
              825,
            ],
            [
              793,
              832,
            ],
            [
              775,
              839,
            ],
            [
              586,
              910,
            ],
            [
              482,
              836,
            ],
            [
              345,
              984,
            ],
            [
              180,
              1163,
            ],
            [
              156,
              1468,
            ],
            [
              157,
              1624,
            ],
          ],
          labelBBox: {
            x: 211,
            y: 1225,
            width: 154,
            height: 25,
          },
          parent: null,
          relations: [
            '38rqj4',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: '5036dw',
          source: 'paymentPlatform.settlementWorker',
          target: 'externalPsp',
          label: 'batch capture',
          points: [
            [
              1085,
              1489,
            ],
            [
              1163,
              1533,
            ],
            [
              1256,
              1585,
            ],
            [
              1335,
              1629,
            ],
          ],
          labelBBox: {
            x: 1232,
            y: 1550,
            width: 99,
            height: 25,
          },
          parent: null,
          relations: [
            '16smojn',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: '1ehaeh3',
          source: 'paymentPlatform.settlementWorker',
          target: 'observability',
          label: 'emits lag & retry metrics',
          points: [
            [
              767,
              1458,
            ],
            [
              646,
              1503,
            ],
            [
              478,
              1569,
            ],
            [
              333,
              1634,
            ],
            [
              332,
              1635,
            ],
            [
              331,
              1635,
            ],
            [
              329,
              1636,
            ],
          ],
          labelBBox: {
            x: 527,
            y: 1550,
            width: 166,
            height: 25,
          },
          parent: null,
          relations: [
            '14059rj',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
      ],
    },
    payment_components: {
      _type: 'element',
      tags: null,
      links: null,
      viewOf: 'paymentPlatform.paymentService',
      _stage: 'layouted',
      sourcePath: 'payment-system.c4',
      description: null,
      title: 'Components — Payment Service',
      id: 'payment_components',
      autoLayout: {
        direction: 'TB',
      },
      hash: 'Pc55_ZhSg9_wHRdsmPizAAVLVfnCsCC-sxRz5vpZ7e8',
      bounds: {
        x: 0,
        y: 0,
        width: 1757,
        height: 1224,
      },
      nodes: [
        {
          id: 'paymentPlatform.paymentService',
          parent: null,
          level: 0,
          children: [
            'paymentPlatform.paymentService.intentController',
            'paymentPlatform.paymentService.stateEngine',
            'paymentPlatform.paymentService.outboxPublisher',
            'paymentPlatform.paymentService.pspAdapter',
          ],
          inEdges: [],
          outEdges: [
            'kb9dr6',
            'lsy3cy',
            'k7qb2l',
            '1r37rz9',
          ],
          title: 'Payment Service',
          modelRef: 'paymentPlatform.paymentService',
          shape: 'rectangle',
          color: 'primary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Coordinates idempotent payment intents and PSP authorization.',
          },
          tags: [],
          technology: 'Go / gRPC',
          kind: 'container',
          depth: 1,
          x: 322,
          y: 8,
          width: 830,
          height: 931,
          labelBBox: {
            x: 6,
            y: 0,
            width: 109,
            height: 15,
          },
        },
        {
          id: 'paymentPlatform.paymentService.intentController',
          parent: 'paymentPlatform.paymentService',
          level: 1,
          children: [],
          inEdges: [],
          outEdges: [
            '1wwl20z',
          ],
          title: 'Intent Controller',
          modelRef: 'paymentPlatform.paymentService.intentController',
          shape: 'rectangle',
          color: 'secondary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Validates idempotency keys and request schemas.',
          },
          tags: [],
          kind: 'component',
          x: 792,
          y: 69,
          width: 320,
          height: 180,
          labelBBox: {
            x: 23,
            y: 56,
            width: 273,
            height: 65,
          },
        },
        {
          id: 'paymentPlatform.ledgerService',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            'k7qb2l',
          ],
          outEdges: [
            '1gm0bp',
          ],
          title: 'Ledger Service',
          modelRef: 'paymentPlatform.ledgerService',
          shape: 'rectangle',
          color: 'primary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Maintains immutable debit/credit journal entries.',
          },
          tags: [],
          technology: 'Rust / Double-Entry',
          kind: 'container',
          x: 0,
          y: 1044,
          width: 320,
          height: 180,
          labelBBox: {
            x: 26,
            y: 46,
            width: 268,
            height: 85,
          },
        },
        {
          id: 'paymentPlatform.messageBroker',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            '1r37rz9',
          ],
          outEdges: [],
          title: 'Event Broker',
          modelRef: 'paymentPlatform.messageBroker',
          shape: 'queue',
          color: 'amber',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Durable partitioned log for settlement and webhook events.',
          },
          tags: [],
          technology: 'Kafka / Redpanda',
          kind: 'queue',
          x: 1007,
          y: 1048,
          width: 320,
          height: 172,
          labelBBox: {
            x: 35,
            y: 42,
            width: 250,
            height: 85,
          },
        },
        {
          id: 'paymentPlatform.paymentService.stateEngine',
          parent: 'paymentPlatform.paymentService',
          level: 1,
          children: [],
          inEdges: [
            '1wwl20z',
          ],
          outEdges: [
            '1x6s1nq',
            '191obpz',
          ],
          title: 'Payment State Machine',
          modelRef: 'paymentPlatform.paymentService.stateEngine',
          shape: 'rectangle',
          color: 'secondary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Enforces valid transitions: Created -> Authorized -> Captured.',
          },
          tags: [],
          kind: 'component',
          x: 792,
          y: 394,
          width: 320,
          height: 180,
          labelBBox: {
            x: 35,
            y: 56,
            width: 250,
            height: 65,
          },
        },
        {
          id: 'paymentPlatform.paymentsDb',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            'lsy3cy',
            '1gm0bp',
          ],
          outEdges: [],
          title: 'Payments & Ledger DB',
          modelRef: 'paymentPlatform.paymentsDb',
          shape: 'storage',
          color: 'sky',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Stores payment intents, outbox rows, and double-entry postings.',
          },
          tags: [],
          technology: 'PostgreSQL 17',
          kind: 'database',
          x: 577,
          y: 1044,
          width: 320,
          height: 180,
          labelBBox: {
            x: 20,
            y: 46,
            width: 280,
            height: 85,
          },
        },
        {
          id: 'paymentPlatform.paymentService.outboxPublisher',
          parent: 'paymentPlatform.paymentService',
          level: 1,
          children: [],
          inEdges: [
            '1x6s1nq',
          ],
          outEdges: [],
          title: 'Transactional Outbox',
          modelRef: 'paymentPlatform.paymentService.outboxPublisher',
          shape: 'rectangle',
          color: 'secondary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Atomically records domain events alongside state mutations.',
          },
          tags: [],
          kind: 'component',
          x: 362,
          y: 719,
          width: 320,
          height: 180,
          labelBBox: {
            x: 46,
            y: 56,
            width: 228,
            height: 65,
          },
        },
        {
          id: 'paymentPlatform.paymentService.pspAdapter',
          parent: 'paymentPlatform.paymentService',
          level: 1,
          children: [],
          inEdges: [
            '191obpz',
          ],
          outEdges: [
            'kb9dr6',
          ],
          title: 'PSP Client Adapter',
          modelRef: 'paymentPlatform.paymentService.pspAdapter',
          shape: 'rectangle',
          color: 'secondary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Circuit-broken adapter to external card networks.',
          },
          tags: [],
          kind: 'component',
          x: 792,
          y: 719,
          width: 320,
          height: 180,
          labelBBox: {
            x: 30,
            y: 56,
            width: 260,
            height: 65,
          },
        },
        {
          id: 'externalPsp',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            'kb9dr6',
          ],
          outEdges: [],
          title: 'External Card Network / PSP',
          modelRef: 'externalPsp',
          shape: 'rectangle',
          color: 'muted',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Third-party acquiring bank and card authorization rail.',
          },
          tags: [],
          kind: 'external',
          x: 1437,
          y: 1044,
          width: 320,
          height: 180,
          labelBBox: {
            x: 29,
            y: 56,
            width: 262,
            height: 65,
          },
        },
      ],
      edges: [
        {
          id: '1wwl20z',
          source: 'paymentPlatform.paymentService.intentController',
          target: 'paymentPlatform.paymentService.stateEngine',
          label: 'transitions',
          points: [
            [
              952,
              249,
            ],
            [
              952,
              291,
            ],
            [
              952,
              341,
            ],
            [
              952,
              384,
            ],
          ],
          labelBBox: {
            x: 953,
            y: 310,
            width: 79,
            height: 25,
          },
          parent: 'paymentPlatform.paymentService',
          relations: [
            '1mcl3',
          ],
          color: 'gray',
          line: 'dashed',
          head: 'normal',
        },
        {
          id: '1x6s1nq',
          source: 'paymentPlatform.paymentService.stateEngine',
          target: 'paymentPlatform.paymentService.outboxPublisher',
          label: 'appends event',
          points: [
            [
              834,
              574,
            ],
            [
              776,
              617,
            ],
            [
              707,
              669,
            ],
            [
              649,
              713,
            ],
          ],
          labelBBox: {
            x: 750,
            y: 635,
            width: 105,
            height: 25,
          },
          parent: 'paymentPlatform.paymentService',
          relations: [
            '13ghaqb',
          ],
          color: 'gray',
          line: 'dashed',
          head: 'normal',
        },
        {
          id: '191obpz',
          source: 'paymentPlatform.paymentService.stateEngine',
          target: 'paymentPlatform.paymentService.pspAdapter',
          label: 'authorizes',
          points: [
            [
              952,
              574,
            ],
            [
              952,
              616,
            ],
            [
              952,
              666,
            ],
            [
              952,
              709,
            ],
          ],
          labelBBox: {
            x: 952,
            y: 635,
            width: 78,
            height: 25,
          },
          parent: 'paymentPlatform.paymentService',
          relations: [
            '142gyld',
          ],
          color: 'gray',
          line: 'dashed',
          head: 'normal',
        },
        {
          id: 'kb9dr6',
          source: 'paymentPlatform.paymentService.pspAdapter',
          target: 'externalPsp',
          label: 'ISO-8583 / HTTPS auth',
          points: [
            [
              1112,
              890,
            ],
            [
              1208,
              938,
            ],
            [
              1330,
              1000,
            ],
            [
              1428,
              1048,
            ],
          ],
          labelBBox: {
            x: 1294,
            y: 960,
            width: 162,
            height: 25,
          },
          parent: null,
          relations: [
            '1gwcjva',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: '1gm0bp',
          source: 'paymentPlatform.ledgerService',
          target: 'paymentPlatform.paymentsDb',
          label: 'appends journal rows',
          points: [
            [
              320,
              1134,
            ],
            [
              396,
              1134,
            ],
            [
              488,
              1134,
            ],
            [
              566,
              1134,
            ],
          ],
          labelBBox: {
            x: 376,
            y: 1107,
            width: 147,
            height: 25,
          },
          parent: null,
          relations: [
            '136hlbe',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: 'lsy3cy',
          source: 'paymentPlatform.paymentService',
          target: 'paymentPlatform.paymentsDb',
          label: 'reads/writes intents + outbox',
          points: [
            [
              866,
              939,
            ],
            [
              845,
              971,
            ],
            [
              823,
              1005,
            ],
            [
              803,
              1035,
            ],
          ],
          labelBBox: {
            x: 635,
            y: 967,
            width: 197,
            height: 25,
          },
          parent: null,
          relations: [
            'zvp95g',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: 'k7qb2l',
          source: 'paymentPlatform.paymentService',
          target: 'paymentPlatform.ledgerService',
          label: 'posts balanced entries',
          points: [
            [
              737,
              939,
            ],
            [
              604,
              1000,
            ],
            [
              447,
              1052,
            ],
            [
              330,
              1087,
            ],
          ],
          labelBBox: {
            x: 373,
            y: 998,
            width: 155,
            height: 25,
          },
          parent: null,
          relations: [
            'uwfqg3',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: '1r37rz9',
          source: 'paymentPlatform.paymentService',
          target: 'paymentPlatform.messageBroker',
          label: 'publishes PaymentAuthorized',
          points: [
            [
              1038,
              939,
            ],
            [
              1060,
              973,
            ],
            [
              1084,
              1008,
            ],
            [
              1105,
              1040,
            ],
          ],
          labelBBox: {
            x: 874,
            y: 969,
            width: 201,
            height: 25,
          },
          parent: null,
          relations: [
            '1t926rt',
          ],
          color: 'amber',
          line: 'dashed',
          head: 'normal',
          kind: 'async',
        },
      ],
    },
    deployment: {
      _type: 'deployment',
      tags: null,
      links: null,
      _stage: 'layouted',
      sourcePath: 'payment-system.c4',
      description: null,
      title: 'Deployment — Production Topology',
      id: 'deployment',
      autoLayout: {
        direction: 'TB',
      },
      hash: 'WXPDhHMADKwvEUF_13Rt-wsjgrOnKF9Kts7YKB0CkbI',
      bounds: {
        x: 0,
        y: 0,
        width: 1686,
        height: 1664,
      },
      nodes: [
        {
          id: 'prod.usEast.edge',
          parent: null,
          level: 0,
          children: [
            'prod.usEast.edge.apiGateway',
          ],
          inEdges: [],
          outEdges: [
            '1g8qj5d',
            '1ak805t',
          ],
          deploymentRef: 'prod.usEast.edge',
          title: 'Cloudflare Edge',
          kind: 'managedService',
          color: 'primary',
          shape: 'rectangle',
          modelRef: 'paymentPlatform.apiGateway',
          tags: [],
          style: {
            opacity: 15,
            size: 'md',
          },
          depth: 1,
          x: 272,
          y: 8,
          width: 384,
          height: 265,
          labelBBox: {
            x: 6,
            y: 0,
            width: 114,
            height: 15,
          },
        },
        {
          id: 'prod.usEast.edge.apiGateway',
          parent: 'prod.usEast.edge',
          level: 1,
          children: [],
          inEdges: [],
          outEdges: [
            '1g8qj5d',
            '1ak805t',
          ],
          kind: 'instance',
          title: 'API Gateway',
          description: {
            txt: 'Terminates TLS, enforces rate limits, and routes requests.',
          },
          technology: 'Edge Proxy / WAF',
          tags: [],
          color: 'primary',
          shape: 'rectangle',
          style: {
            opacity: 15,
            size: 'md',
          },
          deploymentRef: 'prod.usEast.edge.apiGateway',
          modelRef: 'paymentPlatform.apiGateway',
          x: 304,
          y: 61,
          width: 320,
          height: 180,
          labelBBox: {
            x: 21,
            y: 46,
            width: 278,
            height: 85,
          },
        },
        {
          id: 'prod.usEast.eks',
          parent: null,
          level: 0,
          children: [
            'prod.usEast.eks.payPod',
            'prod.usEast.eks.authPod',
            'prod.usEast.eks.workerPod',
            'prod.usEast.eks.ledgerPod',
          ],
          inEdges: [
            '1g8qj5d',
            '1ak805t',
            '1svh22',
          ],
          outEdges: [
            'ksqpw3',
            '16lvois',
            '1a1e6fa',
            '1gzizu5',
          ],
          deploymentRef: 'prod.usEast.eks',
          title: 'Kubernetes Cluster',
          kind: 'cluster',
          color: 'primary',
          shape: 'rectangle',
          tags: [],
          style: {
            opacity: 15,
            size: 'md',
          },
          depth: 1,
          x: 8,
          y: 339,
          width: 870,
          height: 982,
          labelBBox: {
            x: 6,
            y: 0,
            width: 135,
            height: 15,
          },
        },
        {
          id: 'prod.usEast.eks.payPod',
          parent: 'prod.usEast.eks',
          level: 1,
          children: [],
          inEdges: [
            '1ak805t',
          ],
          outEdges: [
            '34tv55',
            'ksqpw3',
            '16lvois',
          ],
          kind: 'instance',
          title: 'Payment Service',
          description: {
            txt: 'Coordinates idempotent payment intents and PSP authorization.',
          },
          technology: 'Go / gRPC',
          tags: [],
          color: 'primary',
          shape: 'rectangle',
          style: {
            opacity: 15,
            size: 'md',
          },
          deploymentRef: 'prod.usEast.eks.payPod',
          modelRef: 'paymentPlatform.paymentService',
          navigateTo: 'payment_components',
          x: 58,
          y: 410,
          width: 320,
          height: 180,
          labelBBox: {
            x: 23,
            y: 47,
            width: 273,
            height: 84,
          },
        },
        {
          id: 'prod.usEast.eks.authPod',
          parent: 'prod.usEast.eks',
          level: 1,
          children: [],
          inEdges: [
            '1g8qj5d',
          ],
          outEdges: [],
          kind: 'instance',
          title: 'Auth Service',
          description: {
            txt: 'Validates merchant API keys and short-lived bearer tokens.',
          },
          technology: 'OIDC / JWT',
          tags: [],
          color: 'primary',
          shape: 'rectangle',
          style: {
            opacity: 15,
            size: 'md',
          },
          deploymentRef: 'prod.usEast.eks.authPod',
          modelRef: 'paymentPlatform.authService',
          x: 508,
          y: 410,
          width: 320,
          height: 180,
          labelBBox: {
            x: 26,
            y: 47,
            width: 267,
            height: 84,
          },
        },
        {
          id: 'prod.usEast.eks.workerPod',
          parent: 'prod.usEast.eks',
          level: 1,
          children: [],
          inEdges: [
            '1svh22',
          ],
          outEdges: [
            '1gzizu5',
          ],
          kind: 'instance',
          title: 'Settlement Worker',
          description: {
            txt: 'Consumes authorized events and reconciles batch payouts.',
          },
          technology: 'Worker Pool',
          tags: [],
          color: 'primary',
          shape: 'rectangle',
          style: {
            opacity: 15,
            size: 'md',
          },
          deploymentRef: 'prod.usEast.eks.workerPod',
          modelRef: 'paymentPlatform.settlementWorker',
          x: 508,
          y: 1091,
          width: 320,
          height: 180,
          labelBBox: {
            x: 46,
            y: 46,
            width: 227,
            height: 84,
          },
        },
        {
          id: 'prod.usEast.eks.ledgerPod',
          parent: 'prod.usEast.eks',
          level: 1,
          children: [],
          inEdges: [
            '34tv55',
          ],
          outEdges: [
            '1a1e6fa',
          ],
          kind: 'instance',
          title: 'Ledger Service',
          description: {
            txt: 'Maintains immutable debit/credit journal entries.',
          },
          technology: 'Rust / Double-Entry',
          tags: [],
          color: 'primary',
          shape: 'rectangle',
          style: {
            opacity: 15,
            size: 'md',
          },
          deploymentRef: 'prod.usEast.eks.ledgerPod',
          modelRef: 'paymentPlatform.ledgerService',
          x: 58,
          y: 756,
          width: 320,
          height: 180,
          labelBBox: {
            x: 26,
            y: 46,
            width: 268,
            height: 84,
          },
        },
        {
          id: 'prod.usEast.dataTier',
          parent: null,
          level: 0,
          children: [
            'prod.usEast.dataTier.pgPrimary',
            'prod.usEast.dataTier.kafkaCluster',
          ],
          inEdges: [
            'ksqpw3',
            '16lvois',
            '1a1e6fa',
            '1gzizu5',
          ],
          outEdges: [
            '1svh22',
          ],
          deploymentRef: 'prod.usEast.dataTier',
          title: 'Managed Data Tier',
          kind: 'managedService',
          color: 'primary',
          shape: 'rectangle',
          tags: [],
          style: {
            opacity: 15,
            size: 'md',
          },
          depth: 1,
          x: 886,
          y: 688,
          width: 420,
          height: 968,
          labelBBox: {
            x: 6,
            y: 0,
            width: 123,
            height: 15,
          },
        },
        {
          id: 'prod.usEast.dataTier.pgPrimary',
          parent: 'prod.usEast.dataTier',
          level: 1,
          children: [],
          inEdges: [
            'ksqpw3',
            '1a1e6fa',
            '1gzizu5',
          ],
          outEdges: [],
          kind: 'instance',
          title: 'Payments & Ledger DB',
          description: {
            txt: 'Stores payment intents, outbox rows, and double-entry postings.',
          },
          technology: 'PostgreSQL 17',
          tags: [],
          color: 'sky',
          shape: 'storage',
          style: {
            opacity: 15,
            size: 'md',
          },
          deploymentRef: 'prod.usEast.dataTier.pgPrimary',
          modelRef: 'paymentPlatform.paymentsDb',
          x: 936,
          y: 1426,
          width: 320,
          height: 180,
          labelBBox: {
            x: 20,
            y: 46,
            width: 280,
            height: 84,
          },
        },
        {
          id: 'prod.usEast.dataTier.kafkaCluster',
          parent: 'prod.usEast.dataTier',
          level: 1,
          children: [],
          inEdges: [
            '16lvois',
          ],
          outEdges: [
            '1svh22',
          ],
          kind: 'instance',
          title: 'Event Broker',
          description: {
            txt: 'Durable partitioned log for settlement and webhook events.',
          },
          technology: 'Kafka / Redpanda',
          tags: [],
          color: 'amber',
          shape: 'queue',
          style: {
            opacity: 15,
            size: 'md',
          },
          deploymentRef: 'prod.usEast.dataTier.kafkaCluster',
          modelRef: 'paymentPlatform.messageBroker',
          x: 936,
          y: 760,
          width: 320,
          height: 172,
          labelBBox: {
            x: 35,
            y: 42,
            width: 250,
            height: 84,
          },
        },
      ],
      edges: [
        {
          id: '34tv55',
          source: 'prod.usEast.eks.payPod',
          target: 'prod.usEast.eks.ledgerPod',
          label: 'posts balanced entries',
          points: [
            [
              218,
              590,
            ],
            [
              218,
              638,
            ],
            [
              218,
              697,
            ],
            [
              218,
              746,
            ],
          ],
          labelBBox: {
            x: 219,
            y: 656,
            width: 155,
            height: 25,
          },
          parent: 'prod.usEast.eks',
          relations: [
            'uwfqg3',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: '1g8qj5d',
          source: 'prod.usEast.edge.apiGateway',
          target: 'prod.usEast.eks.authPod',
          label: 'verifies token',
          points: [
            [
              516,
              241,
            ],
            [
              545,
              290,
            ],
            [
              581,
              351,
            ],
            [
              611,
              402,
            ],
          ],
          labelBBox: {
            x: 567,
            y: 307,
            width: 97,
            height: 25,
          },
          parent: null,
          relations: [
            '1r5whdz',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: '1ak805t',
          source: 'prod.usEast.edge.apiGateway',
          target: 'prod.usEast.eks.payPod',
          label: 'routes /v1/payments',
          points: [
            [
              401,
              241,
            ],
            [
              366,
              290,
            ],
            [
              323,
              352,
            ],
            [
              287,
              402,
            ],
          ],
          labelBBox: {
            x: 348,
            y: 307,
            width: 144,
            height: 25,
          },
          parent: null,
          relations: [
            'wi16my',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: 'ksqpw3',
          source: 'prod.usEast.eks.payPod',
          target: 'prod.usEast.dataTier.pgPrimary',
          label: 'reads/writes intents + outbox',
          points: [
            [
              378,
              571,
            ],
            [
              399,
              578,
            ],
            [
              422,
              585,
            ],
            [
              443,
              590,
            ],
            [
              634,
              636,
            ],
            [
              1183,
              549,
            ],
            [
              1321,
              688,
            ],
            [
              1532,
              902,
            ],
            [
              1536,
              1103,
            ],
            [
              1382,
              1361,
            ],
            [
              1356,
              1405,
            ],
            [
              1312,
              1437,
            ],
            [
              1266,
              1460,
            ],
          ],
          labelBBox: {
            x: 1490,
            y: 1001,
            width: 197,
            height: 25,
          },
          parent: null,
          relations: [
            'zvp95g',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: '16lvois',
          source: 'prod.usEast.eks.payPod',
          target: 'prod.usEast.dataTier.kafkaCluster',
          label: 'publishes PaymentAuthorized',
          points: [
            [
              378,
              568,
            ],
            [
              400,
              576,
            ],
            [
              422,
              584,
            ],
            [
              443,
              590,
            ],
            [
              646,
              651,
            ],
            [
              719,
              596,
            ],
            [
              910,
              688,
            ],
            [
              944,
              705,
            ],
            [
              977,
              729,
            ],
            [
              1005,
              753,
            ],
          ],
          labelBBox: {
            x: 888,
            y: 656,
            width: 201,
            height: 25,
          },
          parent: null,
          relations: [
            '1t926rt',
          ],
          color: 'amber',
          line: 'dashed',
          head: 'normal',
          kind: 'async',
        },
        {
          id: '1a1e6fa',
          source: 'prod.usEast.eks.ledgerPod',
          target: 'prod.usEast.dataTier.pgPrimary',
          label: 'appends journal rows',
          points: [
            [
              206,
              935,
            ],
            [
              197,
              1041,
            ],
            [
              199,
              1217,
            ],
            [
              296,
              1321,
            ],
            [
              380,
              1411,
            ],
            [
              716,
              1468,
            ],
            [
              925,
              1495,
            ],
          ],
          labelBBox: {
            x: 297,
            y: 1169,
            width: 147,
            height: 25,
          },
          parent: null,
          relations: [
            '136hlbe',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: '1gzizu5',
          source: 'prod.usEast.eks.workerPod',
          target: 'prod.usEast.dataTier.pgPrimary',
          label: 'marks settled',
          points: [
            [
              782,
              1270,
            ],
            [
              842,
              1317,
            ],
            [
              915,
              1374,
            ],
            [
              976,
              1421,
            ],
          ],
          labelBBox: {
            x: 895,
            y: 1336,
            width: 99,
            height: 25,
          },
          parent: null,
          relations: [
            'idzzjo',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          kind: 'sync',
        },
        {
          id: '1svh22',
          source: 'prod.usEast.dataTier.kafkaCluster',
          target: 'prod.usEast.eks.workerPod',
          label: 'delivers event',
          points: [
            [
              987,
              932,
            ],
            [
              927,
              978,
            ],
            [
              852,
              1036,
            ],
            [
              790,
              1084,
            ],
          ],
          labelBBox: {
            x: 895,
            y: 1001,
            width: 100,
            height: 25,
          },
          parent: null,
          relations: [
            '40jphw',
          ],
          color: 'amber',
          line: 'dashed',
          head: 'normal',
          kind: 'async',
        },
      ],
    },
    processing_flow: {
      _type: 'dynamic',
      tags: null,
      links: null,
      _stage: 'layouted',
      sourcePath: 'payment-system.c4',
      description: null,
      title: 'Dynamic Flow — Idempotent Payment Authorization',
      id: 'processing_flow',
      variant: 'diagram',
      flow: [
        'step-01',
        'step-02',
        'step-03',
        'step-04',
        'step-05',
        'step-06',
        'step-07',
        'step-08',
      ],
      autoLayout: {
        direction: 'LR',
      },
      hash: 'V64bwvNT5wRCgEFAlWgMLhrP5Fz8aejJqD5XcxYJWX4',
      sequenceLayout: {
        actors: [
          {
            id: 'customer',
            x: 0,
            y: 0,
            width: 320,
            height: 180,
            ports: [
              {
                id: 'step-01_source',
                cx: 160,
                cy: 250,
                height: 40,
                type: 'source',
                position: 'right',
              },
            ],
          },
          {
            id: 'paymentPlatform.apiGateway',
            x: 400,
            y: 0,
            width: 320,
            height: 180,
            ports: [
              {
                id: 'step-01_target',
                cx: 160,
                cy: 250,
                height: 24,
                type: 'target',
                position: 'left',
              },
              {
                id: 'step-02_source',
                cx: 160,
                cy: 272,
                height: 40,
                type: 'source',
                position: 'right',
              },
              {
                id: 'step-03_source',
                cx: 160,
                cy: 374,
                height: 40,
                type: 'source',
                position: 'right',
              },
            ],
          },
          {
            id: 'paymentPlatform.authService',
            x: 800,
            y: 0,
            width: 320,
            height: 180,
            ports: [
              {
                id: 'step-02_target',
                cx: 160,
                cy: 272,
                height: 24,
                type: 'target',
                position: 'left',
              },
            ],
          },
          {
            id: 'paymentPlatform.paymentService',
            x: 1200,
            y: 0,
            width: 320,
            height: 180,
            ports: [
              {
                id: 'step-03_target',
                cx: 160,
                cy: 374,
                height: 24,
                type: 'target',
                position: 'left',
              },
              {
                id: 'step-04_source',
                cx: 160,
                cy: 396,
                height: 40,
                type: 'source',
                position: 'right',
              },
              {
                id: 'step-05_source',
                cx: 160,
                cy: 498,
                height: 40,
                type: 'source',
                position: 'right',
              },
              {
                id: 'step-06_source',
                cx: 160,
                cy: 600,
                height: 40,
                type: 'source',
                position: 'right',
              },
              {
                id: 'step-07_source',
                cx: 160,
                cy: 702,
                height: 40,
                type: 'source',
                position: 'right',
              },
            ],
          },
          {
            id: 'paymentPlatform.paymentsDb',
            x: 1600,
            y: 0,
            width: 320,
            height: 180,
            ports: [
              {
                id: 'step-04_target',
                cx: 160,
                cy: 396,
                height: 24,
                type: 'target',
                position: 'left',
              },
            ],
          },
          {
            id: 'externalPsp',
            x: 2000,
            y: 0,
            width: 320,
            height: 180,
            ports: [
              {
                id: 'step-05_target',
                cx: 160,
                cy: 498,
                height: 24,
                type: 'target',
                position: 'left',
              },
            ],
          },
          {
            id: 'paymentPlatform.ledgerService',
            x: 2400,
            y: 0,
            width: 320,
            height: 180,
            ports: [
              {
                id: 'step-06_target',
                cx: 160,
                cy: 600,
                height: 24,
                type: 'target',
                position: 'left',
              },
            ],
          },
          {
            id: 'paymentPlatform.messageBroker',
            x: 2800,
            y: 4,
            width: 320,
            height: 172,
            ports: [
              {
                id: 'step-07_target',
                cx: 160,
                cy: 698,
                height: 24,
                type: 'target',
                position: 'left',
              },
              {
                id: 'step-08_source',
                cx: 160,
                cy: 720,
                height: 40,
                type: 'source',
                position: 'right',
              },
            ],
          },
          {
            id: 'paymentPlatform.settlementWorker',
            x: 3200,
            y: 0,
            width: 320,
            height: 180,
            ports: [
              {
                id: 'step-08_target',
                cx: 160,
                cy: 724,
                height: 24,
                type: 'target',
                position: 'left',
              },
            ],
          },
        ],
        compounds: [],
        steps: [
          {
            id: 'step-01',
            sourceHandle: 'step-01_source',
            targetHandle: 'step-01_target',
            labelBBox: {
              width: 289,
              height: 28,
            },
          },
          {
            id: 'step-02',
            sourceHandle: 'step-02_source',
            targetHandle: 'step-02_target',
            labelBBox: {
              width: 160,
              height: 28,
            },
          },
          {
            id: 'step-03',
            sourceHandle: 'step-03_source',
            targetHandle: 'step-03_target',
            labelBBox: {
              width: 144,
              height: 28,
            },
          },
          {
            id: 'step-04',
            sourceHandle: 'step-04_source',
            targetHandle: 'step-04_target',
            labelBBox: {
              width: 192,
              height: 28,
            },
          },
          {
            id: 'step-05',
            sourceHandle: 'step-05_source',
            targetHandle: 'step-05_target',
            labelBBox: {
              width: 132,
              height: 28,
            },
          },
          {
            id: 'step-06',
            sourceHandle: 'step-06_source',
            targetHandle: 'step-06_target',
            labelBBox: {
              width: 160,
              height: 28,
            },
          },
          {
            id: 'step-07',
            sourceHandle: 'step-07_source',
            targetHandle: 'step-07_target',
            labelBBox: {
              width: 214,
              height: 28,
            },
          },
          {
            id: 'step-08',
            sourceHandle: 'step-08_source',
            targetHandle: 'step-08_target',
            labelBBox: {
              width: 204,
              height: 28,
            },
          },
        ],
        parallelAreas: [],
        subflows: [],
        bounds: {
          x: 0,
          y: 0,
          width: 3520,
          height: 802,
        },
      },
      bounds: {
        x: 0,
        y: 0,
        width: 2936,
        height: 1046,
      },
      nodes: [
        {
          id: 'customer',
          parent: null,
          level: 0,
          children: [],
          inEdges: [],
          outEdges: [
            'step-01',
          ],
          title: 'Merchant Customer',
          modelRef: 'customer',
          shape: 'person',
          color: 'slate',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Initiates checkout and receives payment confirmation.',
          },
          tags: [],
          kind: 'actor',
          x: 0,
          y: 290,
          width: 320,
          height: 180,
          labelBBox: {
            x: 25,
            y: 56,
            width: 271,
            height: 65,
          },
        },
        {
          id: 'paymentPlatform.apiGateway',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            'step-01',
          ],
          outEdges: [
            'step-02',
            'step-03',
          ],
          title: 'API Gateway',
          modelRef: 'paymentPlatform.apiGateway',
          shape: 'rectangle',
          color: 'primary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Terminates TLS, enforces rate limits, and routes requests.',
          },
          tags: [],
          technology: 'Edge Proxy / WAF',
          kind: 'container',
          x: 726,
          y: 290,
          width: 320,
          height: 180,
          labelBBox: {
            x: 21,
            y: 46,
            width: 278,
            height: 85,
          },
        },
        {
          id: 'paymentPlatform.authService',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            'step-02',
          ],
          outEdges: [],
          title: 'Auth Service',
          modelRef: 'paymentPlatform.authService',
          shape: 'rectangle',
          color: 'primary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Validates merchant API keys and short-lived bearer tokens.',
          },
          tags: [],
          technology: 'OIDC / JWT',
          kind: 'container',
          x: 1324,
          y: 145,
          width: 320,
          height: 180,
          labelBBox: {
            x: 26,
            y: 46,
            width: 267,
            height: 85,
          },
        },
        {
          id: 'paymentPlatform.paymentService',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            'step-03',
          ],
          outEdges: [
            'step-04',
            'step-05',
            'step-06',
            'step-07',
          ],
          title: 'Payment Service',
          modelRef: 'paymentPlatform.paymentService',
          shape: 'rectangle',
          color: 'primary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Coordinates idempotent payment intents and PSP authorization.',
          },
          tags: [],
          technology: 'Go / gRPC',
          kind: 'container',
          navigateTo: 'payment_components',
          x: 1324,
          y: 435,
          width: 320,
          height: 180,
          labelBBox: {
            x: 23,
            y: 46,
            width: 273,
            height: 85,
          },
        },
        {
          id: 'paymentPlatform.paymentsDb',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            'step-04',
          ],
          outEdges: [],
          title: 'Payments & Ledger DB',
          modelRef: 'paymentPlatform.paymentsDb',
          shape: 'storage',
          color: 'sky',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Stores payment intents, outbox rows, and double-entry postings.',
          },
          tags: [],
          technology: 'PostgreSQL 17',
          kind: 'database',
          x: 1975,
          y: 0,
          width: 320,
          height: 180,
          labelBBox: {
            x: 20,
            y: 46,
            width: 280,
            height: 85,
          },
        },
        {
          id: 'externalPsp',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            'step-05',
          ],
          outEdges: [],
          title: 'External Card Network / PSP',
          modelRef: 'externalPsp',
          shape: 'rectangle',
          color: 'muted',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Third-party acquiring bank and card authorization rail.',
          },
          tags: [],
          kind: 'external',
          x: 1975,
          y: 290,
          width: 320,
          height: 180,
          labelBBox: {
            x: 29,
            y: 56,
            width: 262,
            height: 65,
          },
        },
        {
          id: 'paymentPlatform.ledgerService',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            'step-06',
          ],
          outEdges: [],
          title: 'Ledger Service',
          modelRef: 'paymentPlatform.ledgerService',
          shape: 'rectangle',
          color: 'primary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Maintains immutable debit/credit journal entries.',
          },
          tags: [],
          technology: 'Rust / Double-Entry',
          kind: 'container',
          x: 1975,
          y: 580,
          width: 320,
          height: 180,
          labelBBox: {
            x: 26,
            y: 46,
            width: 268,
            height: 85,
          },
        },
        {
          id: 'paymentPlatform.messageBroker',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            'step-07',
          ],
          outEdges: [
            'step-08',
          ],
          title: 'Event Broker',
          modelRef: 'paymentPlatform.messageBroker',
          shape: 'queue',
          color: 'amber',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Durable partitioned log for settlement and webhook events.',
          },
          tags: [],
          technology: 'Kafka / Redpanda',
          kind: 'queue',
          x: 1975,
          y: 870,
          width: 320,
          height: 172,
          labelBBox: {
            x: 35,
            y: 42,
            width: 250,
            height: 85,
          },
        },
        {
          id: 'paymentPlatform.settlementWorker',
          parent: null,
          level: 0,
          children: [],
          inEdges: [
            'step-08',
          ],
          outEdges: [],
          title: 'Settlement Worker',
          modelRef: 'paymentPlatform.settlementWorker',
          shape: 'rectangle',
          color: 'primary',
          style: {
            opacity: 15,
            size: 'md',
          },
          description: {
            txt: 'Consumes authorized events and reconciles batch payouts.',
          },
          tags: [],
          technology: 'Worker Pool',
          kind: 'container',
          x: 2616,
          y: 866,
          width: 320,
          height: 180,
          labelBBox: {
            x: 46,
            y: 46,
            width: 227,
            height: 85,
          },
        },
      ],
      edges: [
        {
          id: 'step-01',
          source: 'customer',
          target: 'paymentPlatform.apiGateway',
          label: 'POST /v1/payments (Idempotency-Key)',
          points: [
            [
              320,
              380,
            ],
            [
              437,
              380,
            ],
            [
              597,
              380,
            ],
            [
              716,
              380,
            ],
          ],
          labelBBox: {
            x: 389,
            y: 348,
            width: 273,
            height: 20,
          },
          parent: null,
          relations: [
            '17uf5xs',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          tags: [],
          kind: 'sync',
          astPath: '/steps@0',
        },
        {
          id: 'step-02',
          source: 'paymentPlatform.apiGateway',
          target: 'paymentPlatform.authService',
          label: 'Verify bearer token',
          points: [
            [
              1046,
              341,
            ],
            [
              1129,
              321,
            ],
            [
              1230,
              297,
            ],
            [
              1314,
              276,
            ],
          ],
          labelBBox: {
            x: 1116,
            y: 258,
            width: 144,
            height: 20,
          },
          parent: null,
          relations: [
            '1r5whdz',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          tags: [],
          kind: 'sync',
          astPath: '/steps@1',
        },
        {
          id: 'step-03',
          source: 'paymentPlatform.apiGateway',
          target: 'paymentPlatform.paymentService',
          label: 'Forward request',
          points: [
            [
              1046,
              419,
            ],
            [
              1129,
              439,
            ],
            [
              1230,
              463,
            ],
            [
              1314,
              484,
            ],
          ],
          labelBBox: {
            x: 1124,
            y: 403,
            width: 128,
            height: 20,
          },
          parent: null,
          relations: [
            'wi16my',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          tags: [],
          kind: 'sync',
          astPath: '/steps@2',
        },
        {
          id: 'step-04',
          source: 'paymentPlatform.paymentService',
          target: 'paymentPlatform.paymentsDb',
          label: 'Insert intent (PENDING)',
          points: [
            [
              1605,
              435,
            ],
            [
              1637,
              412,
            ],
            [
              1671,
              387,
            ],
            [
              1704,
              365,
            ],
            [
              1797,
              302,
            ],
            [
              1903,
              234,
            ],
            [
              1987,
              181,
            ],
          ],
          labelBBox: {
            x: 1724,
            y: 195,
            width: 176,
            height: 20,
          },
          parent: null,
          relations: [
            'zvp95g',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          tags: [],
          kind: 'sync',
          astPath: '/steps@3',
        },
        {
          id: 'step-05',
          source: 'paymentPlatform.paymentService',
          target: 'externalPsp',
          label: 'Authorize card',
          points: [
            [
              1644,
              490,
            ],
            [
              1741,
              468,
            ],
            [
              1866,
              440,
            ],
            [
              1965,
              418,
            ],
          ],
          labelBBox: {
            x: 1754,
            y: 399,
            width: 116,
            height: 20,
          },
          parent: null,
          relations: [
            '1gwcjva',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          tags: [],
          kind: 'sync',
          astPath: '/steps@4',
        },
        {
          id: 'step-06',
          source: 'paymentPlatform.paymentService',
          target: 'paymentPlatform.ledgerService',
          label: 'Record debit/credit',
          points: [
            [
              1644,
              560,
            ],
            [
              1741,
              582,
            ],
            [
              1866,
              610,
            ],
            [
              1965,
              632,
            ],
          ],
          labelBBox: {
            x: 1740,
            y: 544,
            width: 144,
            height: 20,
          },
          parent: null,
          relations: [
            'uwfqg3',
          ],
          color: 'gray',
          line: 'solid',
          head: 'normal',
          tags: [],
          kind: 'sync',
          astPath: '/steps@5',
        },
        {
          id: 'step-07',
          source: 'paymentPlatform.paymentService',
          target: 'paymentPlatform.messageBroker',
          label: 'Publish PaymentAuthorized',
          points: [
            [
              1605,
              615,
            ],
            [
              1637,
              638,
            ],
            [
              1671,
              663,
            ],
            [
              1704,
              685,
            ],
            [
              1795,
              747,
            ],
            [
              1900,
              813,
            ],
            [
              1984,
              865,
            ],
          ],
          labelBBox: {
            x: 1713,
            y: 653,
            width: 198,
            height: 20,
          },
          parent: null,
          relations: [
            '1t926rt',
          ],
          color: 'amber',
          line: 'dashed',
          head: 'normal',
          tags: [],
          kind: 'async',
          astPath: '/steps@6',
        },
        {
          id: 'step-08',
          source: 'paymentPlatform.messageBroker',
          target: 'paymentPlatform.settlementWorker',
          label: 'Async capture & reconcile',
          points: [
            [
              2295,
              956,
            ],
            [
              2389,
              956,
            ],
            [
              2509,
              956,
            ],
            [
              2606,
              956,
            ],
          ],
          labelBBox: {
            x: 2364,
            y: 924,
            width: 188,
            height: 20,
          },
          parent: null,
          relations: [
            '40jphw',
          ],
          color: 'amber',
          line: 'dashed',
          head: 'normal',
          tags: [],
          kind: 'async',
          astPath: '/steps@7',
        },
      ],
    },
  },
  deployments: {
    elements: {
      prod: {
        style: {},
        kind: 'environment',
        title: 'Production',
        id: 'prod',
      },
      'prod.usEast': {
        style: {},
        kind: 'region',
        title: 'us-east-1',
        id: 'prod.usEast',
      },
      'prod.usEast.edge': {
        style: {},
        kind: 'managedService',
        title: 'Cloudflare Edge',
        id: 'prod.usEast.edge',
      },
      'prod.usEast.eks': {
        style: {},
        kind: 'cluster',
        title: 'Kubernetes Cluster',
        id: 'prod.usEast.eks',
      },
      'prod.usEast.dataTier': {
        style: {},
        kind: 'managedService',
        title: 'Managed Data Tier',
        id: 'prod.usEast.dataTier',
      },
      'prod.usEast.edge.apiGateway': {
        id: 'prod.usEast.edge.apiGateway',
        element: 'paymentPlatform.apiGateway',
        style: {},
      },
      'prod.usEast.eks.authPod': {
        id: 'prod.usEast.eks.authPod',
        element: 'paymentPlatform.authService',
        style: {},
      },
      'prod.usEast.eks.payPod': {
        id: 'prod.usEast.eks.payPod',
        element: 'paymentPlatform.paymentService',
        style: {},
      },
      'prod.usEast.eks.ledgerPod': {
        id: 'prod.usEast.eks.ledgerPod',
        element: 'paymentPlatform.ledgerService',
        style: {},
      },
      'prod.usEast.eks.workerPod': {
        id: 'prod.usEast.eks.workerPod',
        element: 'paymentPlatform.settlementWorker',
        style: {},
      },
      'prod.usEast.dataTier.pgPrimary': {
        id: 'prod.usEast.dataTier.pgPrimary',
        element: 'paymentPlatform.paymentsDb',
        style: {},
      },
      'prod.usEast.dataTier.kafkaCluster': {
        id: 'prod.usEast.dataTier.kafkaCluster',
        element: 'paymentPlatform.messageBroker',
        style: {},
      },
    },
    relations: {},
  },
  imports: {},
  manualLayouts: {},
} as any) as any

/* prettier-ignore-end */
