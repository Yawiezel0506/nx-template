import { Injectable, InternalServerErrorException } from '@nestjs/common';

import { AuthContext, CALLER_TYPES } from '@commerce/auth';
import { CustomerManagementClient } from '@commerce/connectX-gateway';
import { Customer, RelatedParty } from '@commerce/dtos';

@Injectable()
export class RelatedPartyContextService {
  constructor(
    private readonly customerManagementClient: CustomerManagementClient,
  ) {}
  async getCustomer(
    relatedParty: RelatedParty[],
    authContext: AuthContext,
  ): Promise<Customer | undefined> {
    if (
      authContext.callerType &&
      [CALLER_TYPES.GUEST, CALLER_TYPES.UNAUTHENTICATED].includes(
        authContext.callerType.toLowerCase() as CALLER_TYPES,
      )
    )
      return;
    if (relatedParty?.length > 1) {
      throw new InternalServerErrorException(
        'cannot determine customer when multiple related parties are present ',
      );
    }

    const relatedPartyObj = (relatedParty || []).find((party) => party.id);

    if (!relatedPartyObj) return;

    const referredType = relatedPartyObj?.['@referredType'].toLowerCase();

    switch (referredType) {
      case CALLER_TYPES.GUEST:
      case CALLER_TYPES.UNAUTHENTICATED:
        return;
      case CALLER_TYPES.CUSTOMER: {
        return await this.customerManagementClient.getCustomerById(
          authContext,
          relatedPartyObj.id,
        );
      }
      case 'individual':
      case 'organization': {
        const customers = await this.customerManagementClient.searchCustomers(
          authContext,
          {
            'engagedParty.id': relatedPartyObj.id,
          },
        );

        if (customers.length > 1) {
          throw new InternalServerErrorException(
            `Multiple customers found for the given ${referredType} ${relatedPartyObj.id}`,
          );
        }
        return customers[0];
      }
      default:
        return;
    }
  }
}
