import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Budgets } from "./resources/budgets.js";
import { Environments } from "./resources/environments.js";
import { Farms } from "./resources/farms.js";
import { Fleets } from "./resources/fleets.js";
import { Jobs } from "./resources/jobs.js";
import { LicenseEndpoints } from "./resources/license-endpoints.js";
import { Limits } from "./resources/limits.js";
import { Members } from "./resources/members.js";
import { MeteredProducts } from "./resources/metered-products.js";
import { Monitors } from "./resources/monitors.js";
import { Operations } from "./resources/operations.js";
import { QueueFleetAssociations } from "./resources/queue-fleet-associations.js";
import { QueueLimitAssociations } from "./resources/queue-limit-associations.js";
import { Queues } from "./resources/queues.js";
import { Search } from "./resources/search.js";
import { Sessions } from "./resources/sessions.js";
import { Steps } from "./resources/steps.js";
import { StorageProfiles } from "./resources/storage-profiles.js";
import { Tags } from "./resources/tags.js";
import { Tasks } from "./resources/tasks.js";
import { Volumes } from "./resources/volumes.js";
import { Workers } from "./resources/workers.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWSDeadlineCloud. 5 operation(s).
 */
export class AmazonDeadlineCloudClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #budgets?: Budgets;
  #environments?: Environments;
  #farms?: Farms;
  #fleets?: Fleets;
  #jobs?: Jobs;
  #licenseEndpoints?: LicenseEndpoints;
  #limits?: Limits;
  #members?: Members;
  #meteredProducts?: MeteredProducts;
  #monitors?: Monitors;
  #operations?: Operations;
  #queueFleetAssociations?: QueueFleetAssociations;
  #queueLimitAssociations?: QueueLimitAssociations;
  #queues?: Queues;
  #search?: Search;
  #sessions?: Sessions;
  #steps?: Steps;
  #storageProfiles?: StorageProfiles;
  #tags?: Tags;
  #tasks?: Tasks;
  #volumes?: Volumes;
  #workers?: Workers;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_DEADLINE_CLOUD_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonDeadlineCloudClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get budgets(): Budgets {
    return (this.#budgets ??= new Budgets(this.#rawClient, this.#servers, this.#auth));
  }

  get environments(): Environments {
    return (this.#environments ??= new Environments(this.#rawClient, this.#servers, this.#auth));
  }

  get farms(): Farms {
    return (this.#farms ??= new Farms(this.#rawClient, this.#servers, this.#auth));
  }

  get fleets(): Fleets {
    return (this.#fleets ??= new Fleets(this.#rawClient, this.#servers, this.#auth));
  }

  get jobs(): Jobs {
    return (this.#jobs ??= new Jobs(this.#rawClient, this.#servers, this.#auth));
  }

  get licenseEndpoints(): LicenseEndpoints {
    return (this.#licenseEndpoints ??= new LicenseEndpoints(this.#rawClient, this.#servers, this.#auth));
  }

  get limits(): Limits {
    return (this.#limits ??= new Limits(this.#rawClient, this.#servers, this.#auth));
  }

  get members(): Members {
    return (this.#members ??= new Members(this.#rawClient, this.#servers, this.#auth));
  }

  get meteredProducts(): MeteredProducts {
    return (this.#meteredProducts ??= new MeteredProducts(this.#rawClient, this.#servers, this.#auth));
  }

  get monitors(): Monitors {
    return (this.#monitors ??= new Monitors(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get queueFleetAssociations(): QueueFleetAssociations {
    return (this.#queueFleetAssociations ??= new QueueFleetAssociations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get queueLimitAssociations(): QueueLimitAssociations {
    return (this.#queueLimitAssociations ??= new QueueLimitAssociations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get queues(): Queues {
    return (this.#queues ??= new Queues(this.#rawClient, this.#servers, this.#auth));
  }

  get search(): Search {
    return (this.#search ??= new Search(this.#rawClient, this.#servers, this.#auth));
  }

  get sessions(): Sessions {
    return (this.#sessions ??= new Sessions(this.#rawClient, this.#servers, this.#auth));
  }

  get steps(): Steps {
    return (this.#steps ??= new Steps(this.#rawClient, this.#servers, this.#auth));
  }

  get storageProfiles(): StorageProfiles {
    return (this.#storageProfiles ??= new StorageProfiles(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get tasks(): Tasks {
    return (this.#tasks ??= new Tasks(this.#rawClient, this.#servers, this.#auth));
  }

  get volumes(): Volumes {
    return (this.#volumes ??= new Volumes(this.#rawClient, this.#servers, this.#auth));
  }

  get workers(): Workers {
    return (this.#workers ??= new Workers(this.#rawClient, this.#servers, this.#auth));
  }
}
