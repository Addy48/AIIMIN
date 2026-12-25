package aiimin.core.data

import aiimin.core.data.plan.Plan
import aiimin.core.data.plan.planPriceLabel
import com.google.common.truth.Truth.assertThat
import org.junit.Test

class PlanPriceTest {
    @Test fun `free is zero`() = assertThat(planPriceLabel(Plan.FREE, null, null, null, yearly = false)).isEqualTo("₹0")

    @Test fun `without Google Play the planned price shows, never a dash`() {
        assertThat(planPriceLabel(Plan.PRO, null, null, null, yearly = false)).isEqualTo("₹149/month")
        assertThat(planPriceLabel(Plan.PRO, null, null, null, yearly = true)).isEqualTo("₹1490/year")
    }

    @Test fun `new founder year and beta sale guard`() {
        assertThat(Plan.entries.map { it.firstFounderYearInr }).containsExactly(0, 553, 1043, 1743).inOrder()
        assertThat(Plan.entries.none { it.checkoutEnabled }).isTrue()
    }

    @Test fun `the Play Store price wins when there is one`() =
        assertThat(planPriceLabel(Plan.PLUS, "₹59.00", "₹499.00", 30, yearly = true)).isEqualTo("₹499.00/year · save 30%")
}
