import { expect } from 'chai'
import { QuoteQueryParamsJoi } from '../../../../lib/handlers/quote/schema/quote-schema'

const MAX_UINT256 = '115792089237316195423570985008687907853269984665640564039457584007913129639935'
const ABOVE_MAX_UINT256 = '115792089237316195423570985008687907853269984665640564039457584007913129639936'

const baseQuote = {
  tokenInAddress: 'USDC',
  tokenInChainId: 1,
  tokenOutAddress: 'USDT',
  tokenOutChainId: 1,
  type: 'exactIn',
}

describe('QuoteQueryParamsJoi uint256 validation', () => {
  it('accepts the maximum uint256 value', () => {
    const result = QuoteQueryParamsJoi.validate({ ...baseQuote, amount: MAX_UINT256 })

    expect(result.error).to.be.undefined
  })

  it('rejects values greater than uint256', () => {
    const result = QuoteQueryParamsJoi.validate({ ...baseQuote, amount: ABOVE_MAX_UINT256 })

    expect(result.error).not.to.be.undefined
    expect(result.error!.details[0].message).to.equal('"amount" must be less than or equal to 2^256 - 1')
  })

  it('applies the same bound to permit amounts', () => {
    const result = QuoteQueryParamsJoi.validate({
      ...baseQuote,
      amount: '1',
      permitAmount: ABOVE_MAX_UINT256,
    })

    expect(result.error).not.to.be.undefined
    expect(result.error!.details[0].message).to.equal('"permitAmount" must be less than or equal to 2^256 - 1')
  })
})
